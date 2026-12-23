<template>
    <ul v-if="items.length" class="list-disc list-inside">
        <li v-for="(item, index) in items" :key="index">
            {{ field.options?.[item] ?? item }}
        </li>
    </ul>
    <span v-else>Geen</span>
</template>

<script>
import { parseValue } from '../values'

export default {
    props: ['field'],

    computed: {
        items() {
            return parseValue(this.field.value)
        },
    },
}
</script>
