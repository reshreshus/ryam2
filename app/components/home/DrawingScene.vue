<template>
  <div
    class="drawing-scene pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
    :class="[
      ready && 'is-ready',
      bloom === 'soft' && 'bloom-soft',
      mask === 'wide' && 'mask-wide',
    ]"
  >
    <div
      v-if="bloom !== 'none'"
      class="drawing-bloom absolute inset-0"
    />

    <img
      v-if="flatSrc && !desktopLayers"
      :src="flatSrc"
      alt=""
      width="964"
      height="1280"
      class="drawing-flat absolute top-[-10%] left-1/2 h-[128%] w-auto max-w-none origin-center -translate-x-1/2 scale-[1.08] opacity-90"
      draggable="false"
      decoding="async"
    >

    <div
      v-if="!flatSrc || desktopLayers"
      class="drawing-art absolute top-[-10%] left-1/2 h-[128%] w-auto max-w-none origin-center -translate-x-1/2 scale-[1.08]"
      :style="{ aspectRatio: `${drawingCanvas.width} / ${drawingCanvas.height}` }"
    >
      <img
        v-for="(layer, index) in layers"
        :key="layer.name"
        :src="`/images/drawing/${layer.file}`"
        alt=""
        class="drawing-layer absolute h-auto max-w-none select-none"
        :class="layer.name === 'figure-large' && 'drawing-layer--solid'"
        :style="layerStyle(layer, index)"
        draggable="false"
        decoding="async"
        :fetchpriority="layer.name === 'figure-small' ? 'high' : 'auto'"
      >
    </div>

    <div
      v-if="floorFade"
      class="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-void via-void/65 to-transparent"
    />
  </div>
</template>

<script setup lang="ts">
import { drawingCanvas, drawingLayers, type DrawingLayer } from '~/data/drawing'

const props = withDefaults(defineProps<{
  exclude?: readonly string[]
  bloom?: 'full' | 'soft' | 'none'
  floorFade?: boolean
  mask?: 'default' | 'wide'
  /** Extra left offset per layer name, in % of canvas width */
  spreadX?: Record<string, number>
  /** Single flattened image used on small screens instead of stacked layers */
  flatSrc?: string
}>(), {
  exclude: () => [],
  bloom: 'full',
  floorFade: true,
  mask: 'default',
  spreadX: () => ({}),
  flatSrc: '',
})

const reducedMotion = useReducedMotion()
const ready = ref(false)
const desktopLayers = ref(false)
let desktopQuery: MediaQueryList | null = null

function syncDesktopLayers() {
  desktopLayers.value = desktopQuery?.matches ?? false
}

const layers = computed(() =>
  drawingLayers.filter(layer => !props.exclude.includes(layer.name)),
)

onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 768px)')
  syncDesktopLayers()
  desktopQuery.addEventListener('change', syncDesktopLayers)
  requestAnimationFrame(() => {
    ready.value = true
  })
})

onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', syncDesktopLayers)
})

function layerStyle(layer: DrawingLayer, index: number) {
  const nudge = props.spreadX[layer.name] ?? 0
  const left = (layer.x / drawingCanvas.width) * 100 + nudge
  const top = (layer.y / drawingCanvas.height) * 100
  const width = (layer.width / drawingCanvas.width) * 100
  const delay = reducedMotion.value ? 0 : 90 + index * 110

  return {
    left: `${left}%`,
    top: `${top}%`,
    width: `${width}%`,
    zIndex: layer.z,
    '--enter-delay': `${delay}ms`,
  }
}
</script>

<style scoped>
.drawing-bloom {
  opacity: 0.7;
  background: radial-gradient(
    ellipse 50% 54% at 50% 36%,
    rgb(243 238 230 / 0.55) 0%,
    rgb(232 220 196 / 0.28) 38%,
    transparent 68%
  );
}

.bloom-soft .drawing-bloom {
  opacity: 0.58;
  background: radial-gradient(
    ellipse 46% 50% at 50% 38%,
    rgb(243 238 230 / 0.38) 0%,
    rgb(232 220 196 / 0.16) 42%,
    transparent 66%
  );
}

.drawing-art {
  mask-image: radial-gradient(
    ellipse 52% 58% at 50% 36%,
    black 34%,
    rgb(0 0 0 / 0.75) 58%,
    transparent 78%
  );
}

.mask-wide .drawing-art {
  mask-image: radial-gradient(
    ellipse 78% 72% at 50% 40%,
    black 48%,
    rgb(0 0 0 / 0.92) 68%,
    rgb(0 0 0 / 0.55) 84%,
    transparent 100%
  );
}

.drawing-layer {
  opacity: 0;
}

@media (max-width: 767px) {
  .drawing-bloom {
    opacity: 0.4;
  }

  .drawing-art,
  .mask-wide .drawing-art {
    mask-image: none;
  }

  .drawing-layer,
  .drawing-layer--solid {
    opacity: 0.9;
  }

  .drawing-layer--solid {
    opacity: 1;
  }
}

@media (min-width: 768px) and (prefers-reduced-motion: reduce) {
  .is-ready .drawing-layer {
    opacity: 0.92;
  }

  .is-ready .drawing-layer--solid {
    opacity: 1;
  }
}

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .is-ready .drawing-layer {
    animation: layer-flicker 1.15s steps(1, end) both;
    animation-delay: var(--enter-delay, 0ms);
  }

  .is-ready .drawing-layer--solid {
    animation-name: layer-flicker-solid;
  }
}

@keyframes layer-flicker {
  0% {
    opacity: 0;
  }
  8% {
    opacity: 0.55;
  }
  14% {
    opacity: 0.12;
  }
  22% {
    opacity: 0.78;
  }
  30% {
    opacity: 0.2;
  }
  40% {
    opacity: 0.9;
  }
  48% {
    opacity: 0.35;
  }
  58% {
    opacity: 0.95;
  }
  68% {
    opacity: 0.55;
  }
  78% {
    opacity: 0.88;
  }
  88% {
    opacity: 0.7;
  }
  100% {
    opacity: 0.92;
  }
}

@keyframes layer-flicker-solid {
  0% {
    opacity: 0;
  }
  8% {
    opacity: 0.55;
  }
  14% {
    opacity: 0.12;
  }
  22% {
    opacity: 0.78;
  }
  30% {
    opacity: 0.2;
  }
  40% {
    opacity: 0.9;
  }
  48% {
    opacity: 0.35;
  }
  58% {
    opacity: 0.95;
  }
  68% {
    opacity: 0.55;
  }
  78% {
    opacity: 0.92;
  }
  88% {
    opacity: 0.82;
  }
  100% {
    opacity: 1;
  }
}
</style>
