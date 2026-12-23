<template>
    <DefaultField
        v-if="currentlyIsVisible"
        :field="currentField"
        :errors="errors"
        :show-help-text="showHelpText"
        :full-width-content="fullWidthContent"
        :label-for="currentField.uniqueKey + '-0'"
    >
        <template #field>
            <div
                v-for="(item, index) in value"
                :key="index"
                class="flex items-center gap-3 py-2"
            >
                <select
                    :id="currentField.uniqueKey + '-' + index"
                    v-model="value[index]"
                    :disabled="currentlyIsReadonly || currentlyIsImmutable"
                    :aria-label="'Vraag ' + (index + 1)"
                    class="form-control form-input form-input-bordered flex-1"
                    @change="emitChanges"
                >
                    <option value="">Selecteer een vraag</option>
                    <option
                        v-for="(label, optionValue) in currentField.options"
                        :key="optionValue"
                        :value="String(optionValue)"
                    >
                        {{ label }}
                    </option>
                </select>
                <button
                    type="button"
                    :disabled="currentlyIsReadonly || currentlyIsImmutable"
                    :aria-label="'Vraag ' + (index + 1) + ' verwijderen'"
                    class="px-3 py-2 text-red-600"
                    @click="removeItem(index)"
                >
                    Verwijderen
                </button>
            </div>
            <button
                type="button"
                :disabled="currentlyIsReadonly || currentlyIsImmutable"
                class="mt-3 px-4 py-2 bg-primary-500 rounded-lg text-white font-bold shadow hover:bg-primary-600 focus:outline-none focus:ring"
                @click="addItem"
            >
                Vraag toevoegen
            </button>
        </template>
    </DefaultField>
</template>

<script>
import { DependentFormField, HandlesValidationErrors } from 'laravel-nova'
import { parseValue } from '../values'

export default {
    mixins: [DependentFormField, HandlesValidationErrors],

    props: ['resourceName', 'resourceId', 'field'],

    methods: {
        fieldDefaultValue() {
            return []
        },

        setInitialValue() {
            this.value = parseValue(this.currentField.value)
        },

        listenToValueChanges(value) {
            this.value = parseValue(value)
        },

        addItem() {
            this.value.push('')
            this.emitChanges()
        },

        removeItem(index) {
            this.value.splice(index, 1)
            this.emitChanges()
        },

        emitChanges() {
            this.emitFieldValueChange(this.fieldAttribute, this.value)
        },

        fill(formData) {
            this.fillIfVisible(
                formData,
                this.fieldAttribute,
                JSON.stringify(this.value.filter(item => item !== '' && item != null))
            )
        },
    },
}
</script>
