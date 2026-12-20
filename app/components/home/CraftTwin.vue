<template>
  <div
    class="craft-twin pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <!-- Code being written — ghosts from behind the left shoulder -->
    <div
      class="absolute top-[18%] left-[max(0.5rem,calc(50%-28rem))] w-[min(42vw,17rem)] -rotate-2 opacity-40 sm:top-[14%] sm:opacity-50 md:left-[max(1rem,calc(50%-30rem))] md:mix-blend-screen"
    >
      <pre class="font-mono text-[0.62rem] leading-relaxed text-lavender/85 sm:text-[0.7rem]">
        <code>
          <span
            v-for="(line, index) in visibleLines"
            :key="index"
            class="block whitespace-pre"
          ><span
            v-for="(token, tokenIndex) in tokenize(line)"
            :key="tokenIndex"
            :class="token.className"
          >{{ token.text }}</span></span>
          <span
            class="inline-block w-[0.55em] translate-y-px bg-gold-bright/70 align-baseline"
            :class="reducedMotion || liteMotion ? 'opacity-40' : 'animate-caret'"
          >&nbsp;</span>
        </code>
      </pre>
    </div>

    <!-- Hand drawing — ghosts from behind the right shoulder -->
    <div
      class="absolute top-[20%] [max(2.5rem,calc(50%-22rem))] w-[min(38vw,15rem)] rotate-2 opacity-40 sm:top-[5%] sm:opacity-50 md:right-[max(1rem,calc(50%-28.5rem))] md:mix-blend-screen"
    >
      <svg
        viewBox="0 0 160 120"
        class="h-auto w-full text-gold-bright/80"
        fill="none"
      >
        <g
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            class="sketch-stroke"
            :style="strokeStyle(0, 42)"
            d="M80 14 L128 98 H32 Z"
            stroke-width="1.35"
          />
          <circle
            class="sketch-stroke"
            :style="strokeStyle(1, 28)"
            cx="80"
            cy="62"
            r="16"
            stroke-width="1.2"
          />
          <circle
            class="sketch-stroke"
            :style="strokeStyle(2, 12)"
            cx="80"
            cy="62"
            r="4.5"
            stroke-width="1.1"
          />
          <path
            class="sketch-stroke"
            :style="strokeStyle(3, 22)"
            d="M52 48 C60 38, 100 38, 108 48"
            stroke-width="1"
          />
          <path
            class="sketch-stroke"
            :style="strokeStyle(4, 18)"
            d="M58 78 C68 88, 92 88, 102 78"
            stroke-width="1"
          />
          <path
            class="sketch-stroke"
            :style="strokeStyle(5, 16)"
            d="M24 28 L36 22 M124 28 L136 34 M22 86 L34 92"
            stroke-width="0.9"
            opacity="0.7"
          />
        </g>
        <g
          v-if="!reducedMotion && !liteMotion"
          class="transition-transform duration-100 ease-linear"
          :transform="`translate(${pencil.x}, ${pencil.y})`"
        >
          <path
            d="M0 0 L4 -10 L7 -9 L3 1 Z"
            fill="#e0c06a"
            stroke="#c9a14a"
            stroke-width="0.4"
            opacity="0.8"
          />
        </g>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
const source = [
  'fn awaken(dream: &mut Realm) {',
  '  dream.craft(Code);',
  '  dream.sketch(Form);',
  '  // logic ∩ intuition',
  '  dream.breathe();',
  '}',
] as const

const reducedMotion = ref(false)
const liteMotion = ref(false)
const charCount = ref(0)
const drawProgress = ref(0)
const pencil = ref({ x: 80, y: 14 })

const totalChars = source.reduce((sum, line) => sum + line.length + 1, 0)

const visibleLines = computed(() => {
  let remaining = charCount.value
  const lines: string[] = []
  for (const line of source) {
    if (remaining <= 0) break
    if (remaining >= line.length) {
      lines.push(line)
      remaining -= line.length + 1
    }
    else {
      lines.push(line.slice(0, remaining))
      remaining = 0
    }
  }
  return lines
})

const strokeLengths = [42, 28, 12, 22, 18, 16]
const strokeStarts = strokeLengths.reduce<number[]>((acc, len, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1]! + strokeLengths[i - 1]!)
  return acc
}, [])
const totalStroke = strokeLengths.reduce((a, b) => a + b, 0)

function strokeStyle(index: number, length: number) {
  if (reducedMotion.value || liteMotion.value) {
    return {
      strokeDasharray: `${length}`,
      strokeDashoffset: '0',
    }
  }
  const start = strokeStarts[index]!
  const local = Math.min(Math.max(drawProgress.value * totalStroke - start, 0), length)
  return {
    strokeDasharray: `${length}`,
    strokeDashoffset: `${length - local}`,
  }
}

function tokenize(line: string) {
  const parts: Array<{ text: string, className: string }> = []
  const pattern = /(\/\/.*$|\b(?:fn|let|mut|&mut)\b|[A-Z][A-Za-z]+|[{}();,.]|"[^"]*"|[=&]|::)/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(line)) !== null) {
    if (match.index > last) {
      parts.push({ text: line.slice(last, match.index), className: 'text-lavender/90' })
    }
    const token = match[0]
    let className = 'text-lavender/90'
    if (token.startsWith('//')) className = 'text-lavender-muted'
    else if (/^(fn|let|mut|&mut)$/.test(token)) className = 'text-gold-bright'
    else if (/^[A-Z]/.test(token)) className = 'text-peach'
    else if (/^[{}();,.&=:]+$/.test(token) || token === '::') className = 'text-rose'
    parts.push({ text: token, className })
    last = match.index + token.length
  }
  if (last < line.length) {
    parts.push({ text: line.slice(last), className: 'text-lavender/90' })
  }
  return parts
}

const pencilPath = [
  { x: 80, y: 14 },
  { x: 128, y: 98 },
  { x: 32, y: 98 },
  { x: 80, y: 14 },
  { x: 80, y: 46 },
  { x: 96, y: 62 },
  { x: 80, y: 78 },
  { x: 64, y: 62 },
  { x: 80, y: 46 },
  { x: 80, y: 62 },
  { x: 52, y: 48 },
  { x: 108, y: 48 },
  { x: 58, y: 78 },
  { x: 102, y: 78 },
]

function updatePencil(progress: number) {
  const max = pencilPath.length - 1
  const scaled = progress * max
  const i = Math.min(Math.floor(scaled), max - 1)
  const local = scaled - i
  const a = pencilPath[i]!
  const b = pencilPath[i + 1]!
  pencil.value = {
    x: a.x + (b.x - a.x) * local,
    y: a.y + (b.y - a.y) * local,
  }
}

let frame = 0
let raf = 0
let lastPaint = 0
const cycleMs = 11000
const holdMs = 1800
const paintEveryMs = 50

function showStatic() {
  charCount.value = totalChars
  drawProgress.value = 1
  updatePencil(1)
}

function tick(now: number) {
  if (!frame) frame = now
  raf = requestAnimationFrame(tick)

  if (now - lastPaint < paintEveryMs) return
  lastPaint = now

  const elapsed = (now - frame) % (cycleMs + holdMs)

  if (elapsed < cycleMs) {
    const p = elapsed / cycleMs
    const eased = 1 - (1 - p) ** 2.2
    const nextChars = Math.floor(eased * totalChars)
    if (nextChars !== charCount.value) charCount.value = nextChars
    drawProgress.value = eased
    updatePencil(eased)
  }
  else if (charCount.value !== totalChars || drawProgress.value !== 1) {
    showStatic()
  }
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  liteMotion.value = window.matchMedia('(max-width: 767px)').matches
  if (reducedMotion.value || liteMotion.value) {
    showStatic()
    return
  }
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
})
</script>

<style scoped>
.animate-caret {
  animation: caret-blink 1s steps(1) infinite;
}

@keyframes caret-blink {
  0%,
  45% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

.sketch-stroke {
  transition: stroke-dashoffset 80ms linear;
}
</style>
