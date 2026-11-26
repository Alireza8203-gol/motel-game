<template>
  <dl class="doc">
    <div v-for="field in fields" :key="field.label" class="doc__row">
      <dt class="doc__label">{{ field.label }}</dt>
      <dd class="doc__value">{{ field.value }}</dd>
    </div>
  </dl>
</template>

<script lang="ts" setup>
defineProps<{
  fields: { label: string; value: string }[];
}>();
</script>

<style scoped>
.doc {
  margin: 0;
  padding: 12px;
  background: var(--bevel-light);
  border: 1px solid var(--bevel-dark);
}

.doc__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  padding: 8px 0;
  border-bottom: 1px dashed var(--bevel-dark);
}

.doc__row:last-child {
  border-bottom: none;
}

.doc__label {
  color: var(--bevel-dark);
}

.doc__value {
  margin: 0;
  font-weight: bold;
}
</style>
