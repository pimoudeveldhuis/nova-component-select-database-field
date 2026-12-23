const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { resolve } = require('node:path')
const { test } = require('node:test')
const { runInNewContext } = require('node:vm')
const Vue = require('vue')

function loadFields() {
    const components = new Map()
    const mixins = { DependentFormField: {}, HandlesValidationErrors: {} }
    runInNewContext(readFileSync(resolve(__dirname, '../dist/js/field.js'), 'utf8'), {
        Vue,
        LaravelNova: mixins,
        Nova: {
            booting: callback => callback({
                component: (name, component) => components.set(name, component),
            }),
        },
    })
    return { components, mixins, form: components.get('form-nova-component-select-database-field') }
}

test('the classic bundle registers precompiled Nova fields using external mixins', () => {
    const { components, mixins, form } = loadFields()
    assert.equal(components.size, 3)
    for (const prefix of ['form', 'index', 'detail']) {
        const component = components.get(prefix + '-nova-component-select-database-field')
        assert.equal(typeof component.render, 'function')
        assert.equal(component.template, undefined)
    }
    assert.equal(form.mixins[0], mixins.DependentFormField)
    assert.equal(form.mixins[1], mixins.HandlesValidationErrors)
})

test('array and JSON values preserve order and invalid values become empty arrays', () => {
    const { form } = loadFields()
    for (const [value, expected] of [
        [[2, 0, '1'], [2, 0, '1']],
        ['[2,0,"1"]', [2, 0, '1']],
        [null, []], [undefined, []], ['', []], ['invalid', []],
        ['{"id":1}', []], ['null', []], ['false', []], ['1', []],
    ]) {
        const context = { currentField: { value } }
        form.methods.setInitialValue.call(context)
        assert.equal(JSON.stringify(context.value), JSON.stringify(expected))
        if (Array.isArray(value)) assert.notEqual(context.value, value)
    }
})

test('serialization preserves zero identifiers and order while skipping empty rows', () => {
    const { form } = loadFields()
    const context = {
        fieldAttribute: 'required_questions',
        value: [2, 0, '', '0', null, undefined, '1'],
        fillIfVisible: (data, attribute, value) => data.append(attribute, value),
    }
    const data = new FormData()
    form.methods.fill.call(context, data)
    assert.equal(data.get('required_questions'), '[2,0,"0","1"]')
    context.value = []
    const empty = new FormData()
    form.methods.fill.call(context, empty)
    assert.equal(empty.get('required_questions'), '[]')
})

test('add, remove and select changes emit the current array for dependent fields', () => {
    const { form } = loadFields()
    const changes = []
    const context = {
        fieldAttribute: 'required_questions',
        value: [2, 1],
        emitFieldValueChange: (attribute, value) => changes.push([attribute, [...value]]),
    }
    context.emitChanges = form.methods.emitChanges.bind(context)
    form.methods.addItem.call(context)
    form.methods.removeItem.call(context, 1)
    context.value[1] = '0'
    context.emitChanges()
    assert.deepEqual(changes, [
        ['required_questions', [2, 1, '']],
        ['required_questions', [2, '']],
        ['required_questions', [2, '0']],
    ])
})

test('Nova value-change events normalize JSON and array values', () => {
    const { form } = loadFields()
    const context = {}
    form.methods.listenToValueChanges.call(context, '["2","1"]')
    assert.equal(JSON.stringify(context.value), '["2","1"]')
    form.methods.listenToValueChanges.call(context, null)
    assert.equal(JSON.stringify(context.value), '[]')
})
