<script setup>
import { ref } from 'vue'
import Switch from '@/components/Switch/Switch.vue'
// import Icon from '@/components/Icon/Icon.vue'
const test = ref(false)
</script>
<template>
  <Switch v-model="test" active-icon="fa-car" inactive-icon="fa-car" />
</template>