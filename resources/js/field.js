import FormField from './components/FormField.vue'
import IndexField from './components/IndexField.vue'
import DetailField from './components/DetailField.vue'

Nova.booting((app) => {
    app.component('form-nova-component-select-database-field', FormField)
    app.component('index-nova-component-select-database-field', IndexField)
    app.component('detail-nova-component-select-database-field', DetailField)
})
