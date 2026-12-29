<script setup lang="ts">
defineProps<{
  prev?: { href: string; label: string }
  next?: { href: string; label: string }
}>()
</script>

<template>
  <div class="prev-next no-print">
    <a v-if="prev" class="pn-link" :href="prev.href">
      <span>上一项内容</span>
      <strong>{{ prev.label }}</strong>
    </a>
    <a v-if="next" class="pn-link next" :href="next.href">
      <span>下一项内容</span>
      <strong>{{ next.label }}</strong>
    </a>
  </div>
</template>

<style scoped>
.prev-next {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 8px;
}

.pn-link {
  padding: 22px 24px;
  background: rgba(40, 37, 32, 0.86);
  border: 1px solid var(--gold-line);
  border-radius: 12px;
  transition: border-color 0.2s, background-color 0.2s;
}

.pn-link:hover {
  border-color: var(--gold-400);
  background: rgba(198, 161, 91, 0.07);
}

.pn-link.next {
  text-align: right;
}

.pn-link span {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 6px;
}

.pn-link strong {
  font-family: var(--font-serif);
  font-size: 16px;
  color: var(--gold-200);
}

@media (max-width: 640px) {
  .prev-next {
    grid-template-columns: 1fr;
  }
  .pn-link.next {
    text-align: left;
  }
}
</style>
