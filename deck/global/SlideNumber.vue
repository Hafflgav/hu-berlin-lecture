<script setup lang="ts">
/**
 * SlideNumber: the deck's footer, only the slide number bottom-left.
 *
 * Replaces the toolkit's ChapterFooter (date, chapter, position), which has no
 * option for this; the swap happens in deck/vite.config.ts. The class
 * `miragon-footer-text` must stay: the validator finds the footer by it and
 * checks that no slide content runs into it.
 */
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentPage, slides } = useNav()

const HIDDEN_LAYOUTS = ['cover', 'closing', 'section']
const isHidden = computed(() => {
  const slide = (slides.value?.[currentPage.value - 1] as any)?.meta?.slide
  return HIDDEN_LAYOUTS.includes(slide?.frontmatter?.layout)
})
</script>

<template>
  <div v-if="!isHidden" class="miragon-footer" aria-hidden="true">
    <span class="miragon-footer-text">{{ currentPage }}</span>
  </div>
</template>

<style scoped>
.miragon-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  padding: 0 2rem var(--miragon-footer-inset);
  pointer-events: none;
}
.miragon-footer-text {
  font-size: var(--miragon-footer-text-size);
  line-height: 1.5;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--miragon-text-muted);
}
</style>
