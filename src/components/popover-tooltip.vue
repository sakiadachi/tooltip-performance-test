<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import type { CSSProperties } from 'vue'

type Placement = 'top' | 'bottom' | 'left' | 'right'

interface Props {
  placement?: Placement
}

const props = withDefaults(defineProps<Props>(), {
  placement: 'right',
})

// ページ内に1インスタンスのみ配置する。
// data-popover-content を持つ要素がトリガーとなり、
// documentへのデリゲーションで開閉するため、トリガーが何個あってもリスナーは増えない。
const TRIGGER_SELECTOR = '[data-popover-content]'
const OFFSET_PX = 8

const activeDataset = ref<DOMStringMap | null>(null)
const popoverStyle = ref<CSSProperties>({})
let activeTriggerEl: HTMLElement | null = null

const buildStyle = (rect: DOMRect, placement: Placement): CSSProperties => {
  switch (placement) {
    case 'right':
      return {
        left: `${rect.right + OFFSET_PX}px`,
        top: `${rect.top + rect.height / 2}px`,
        transform: 'translateY(-50%)',
      }
    case 'left':
      return {
        left: `${rect.left - OFFSET_PX}px`,
        top: `${rect.top + rect.height / 2}px`,
        transform: 'translate(-100%, -50%)',
      }
    case 'top':
      return {
        left: `${rect.left + rect.width / 2}px`,
        top: `${rect.top - OFFSET_PX}px`,
        transform: 'translate(-50%, -100%)',
      }
    case 'bottom':
      return {
        left: `${rect.left + rect.width / 2}px`,
        top: `${rect.bottom + OFFSET_PX}px`,
        transform: 'translateX(-50%)',
      }
  }
}

const showFor = (triggerEl: HTMLElement) => {
  const placement = (triggerEl.dataset.popoverPlacement as Placement | undefined) ?? props.placement
  popoverStyle.value = buildStyle(triggerEl.getBoundingClientRect(), placement)
  activeDataset.value = triggerEl.dataset
  activeTriggerEl = triggerEl
}

const hide = () => {
  activeDataset.value = null
  activeTriggerEl = null
}

const handleMouseover = (event: MouseEvent) => {
  const triggerEl = (event.target as HTMLElement).closest<HTMLElement>(TRIGGER_SELECTOR)
  if (triggerEl && triggerEl !== activeTriggerEl) {
    showFor(triggerEl)
  }
}

const handleMouseout = (event: MouseEvent) => {
  if (!activeTriggerEl) {
    return
  }
  const relatedTarget = event.relatedTarget as Node | null
  if (!relatedTarget || !activeTriggerEl.contains(relatedTarget)) {
    hide()
  }
}

const handleFocusin = (event: FocusEvent) => {
  const triggerEl = (event.target as HTMLElement).closest<HTMLElement>(TRIGGER_SELECTOR)
  if (triggerEl && triggerEl !== activeTriggerEl) {
    showFor(triggerEl)
  }
}

const handleFocusout = (event: FocusEvent) => {
  if (!activeTriggerEl) return
  const relatedTarget = event.relatedTarget as Node | null
  if (!relatedTarget || !activeTriggerEl.contains(relatedTarget)) {
    hide()
  }
}

onMounted(() => {
  document.addEventListener('mouseover', handleMouseover)
  document.addEventListener('mouseout', handleMouseout)
  document.addEventListener('focusin', handleFocusin)
  document.addEventListener('focusout', handleFocusout)
})

onBeforeUnmount(() => {
  document.removeEventListener('mouseover', handleMouseover)
  document.removeEventListener('mouseout', handleMouseout)
  document.removeEventListener('focusin', handleFocusin)
  document.removeEventListener('focusout', handleFocusout)
})
</script>

<template>
  <span v-if="activeDataset" class="popover" :style="popoverStyle" role="tooltip">
    <slot :dataset="activeDataset">{{ activeDataset.popoverContent }}</slot>
  </span>
</template>

<style scoped>
.popover {
  position: fixed;
  z-index: 10;
  padding: 4px 8px;
  background: #fff;
  border: 1px solid #ccc;
  white-space: nowrap;
  border: 0px solid;
  border-radius: 0.25rem;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
}
</style>
