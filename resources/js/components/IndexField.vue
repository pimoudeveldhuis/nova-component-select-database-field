<template>
    <ValueDisplay :field="field" />
</template>

<script>
import ValueDisplay from './ValueDisplay.vue'

export default {
    components: { ValueDisplay },
    props: ['field'],
}
</script>
