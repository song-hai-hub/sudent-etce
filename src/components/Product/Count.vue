<template>
    <div>
        <h1>{{ counter.count }}</h1>
        <h1>{{ counter.doubleValue }}</h1>
        <button @click="counter.increase">Add Value</button>
        <button @click="counter.decrease">Sub Value</button>

    </div>
</template>

<script setup lang="ts">
import { useCouter } from '../store/count';




const counter = useCouter()

</script>

<style lang="scss" scoped>

</style>