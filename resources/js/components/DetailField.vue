<template>
    <PanelItem :index="index" :field="field">
        <template #value>
            <ValueDisplay :field="field" />
        </template>
    </PanelItem>
</template>

<script>
import ValueDisplay from './ValueDisplay.vue'

export default {
    components: { ValueDisplay },
    props: ['index', 'field'],
}
</script>
