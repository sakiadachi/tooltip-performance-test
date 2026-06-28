<script setup lang="ts">
const items = Array.from({ length: 2000 }, (_, i) => i + 1)
</script>

<template>
  <div class="pa-4">
    <h1 class="mb-4">v-tooltip Performance Test (2000 tooltips)</h1>
    <div class="d-flex flex-wrap ga-2">
      <v-tooltip
        v-for="n in items"
        :key="n"
        location="top"
        :text="`Tooltip ${n}`"
      >
        <template #activator="{ props }">
          <v-btn v-bind="props" size="small" variant="outlined">
            {{ n }}
          </v-btn>
        </template>
      </v-tooltip>
    </div>
  </div>
</template>
