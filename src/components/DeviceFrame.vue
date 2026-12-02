<template>
  <div class="stage relative rounded-xl border bg-muted/40 overflow-hidden">
    <div class="stage-grid" aria-hidden="true"></div>

    <!-- Browser window -->
    <div v-if="device.type === 'browser'" class="relative px-3 py-6 sm:px-8 sm:py-10">
      <div class="browser">
        <div class="browser-bar">
          <span class="flex gap-2 shrink-0" aria-hidden="true">
            <i class="light" style="background:#ff5f57"></i>
            <i class="light" style="background:#febc2e"></i>
            <i class="light" style="background:#28c840"></i>
          </span>
          <span class="browser-url">{{ device.url }}</span>
          <span v-if="device.status" class="browser-status">
            <i class="status-dot" :style="{ background: statusColor, color: statusColor }"></i>
            <span class="hidden sm:inline">{{ device.status }}</span>
          </span>
        </div>
        <div class="screen" :style="{ aspectRatio }">
          <video v-if="isVideo" :src="src" :style="mediaStyle" autoplay muted loop playsinline :aria-label="alt"></video>
          <img v-else :src="src" :alt="alt" :style="mediaStyle" />
        </div>
      </div>
    </div>

    <!-- Phone -->
    <div v-else class="relative flex flex-col items-center gap-4 py-8 sm:py-10">
      <div class="phone">
        <i class="phone-btn left top" aria-hidden="true"></i>
        <i class="phone-btn left mid" aria-hidden="true"></i>
        <i class="phone-btn right" aria-hidden="true"></i>
        <div class="phone-screen" :style="{ aspectRatio }">
          <video v-if="isVideo" :src="src" autoplay muted loop playsinline :aria-label="alt"></video>
          <img v-else :src="src" :alt="alt" />
          <i class="island" aria-hidden="true"></i>
        </div>
      </div>
      <span v-if="device.status" class="inline-flex items-center gap-2 font-mono text-[12px] text-muted-foreground">
        <i class="status-dot" :style="{ background: statusColor, color: statusColor }"></i>{{ device.status }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // { type: 'browser' | 'phone', url?, status?, size: [width, height], cropTop? (px of the source) }
  device: { type: Object, required: true },
  src: { type: String, required: true },
  alt: { type: String, default: '' },
})

const isVideo = computed(() => props.src.toLowerCase().endsWith('.mp4'))

// Visible area of the recording; cropTop hides browser UI that was captured in the recording itself
const aspectRatio = computed(() => {
  const [w, h] = props.device.size
  return `${w} / ${h - (props.device.cropTop || 0)}`
})
const mediaStyle = computed(() => {
  const [w] = props.device.size
  // Percentage margins are relative to the container's width, so this shifts by exactly cropTop source pixels
  return props.device.cropTop ? { marginTop: `-${(props.device.cropTop / w) * 100}%` } : {}
})

const STATUS_COLORS = { live: '#10b981', beta: '#10b981' }
const statusColor = computed(() => STATUS_COLORS[props.device.status] || 'var(--highlight)')
</script>

<style scoped>
.stage-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(90deg, var(--border) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 80%);
  opacity: 0.45;
  pointer-events: none;
}

/* Browser */
.browser {
  position: relative;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  overflow: hidden;
  background: var(--chrome);
  box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.35);
}
.browser-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 14px;
  background: var(--chrome);
  border-bottom: 1px solid var(--border);
}
.light { width: 11px; height: 11px; border-radius: 9999px; display: block; }
.browser-url {
  flex: 1;
  min-width: 0;
  margin: 0 auto;
  max-width: 320px;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted-foreground);
  padding: 4px 12px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--background);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.browser-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--foreground);
}
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  display: inline-block;
  box-shadow: 0 0 8px currentColor;
}
.screen { position: relative; overflow: hidden; background: var(--background); }
.screen video, .screen img { display: block; width: 100%; height: auto; }

/* Phone: always a dark device, in both themes */
.phone {
  position: relative;
  padding: 11px;
  border-radius: 46px;
  background: #0b0e13;
  border: 1px solid #2a3140;
  box-shadow:
    0 30px 70px -28px rgba(0, 0, 0, 0.45),
    0 0 0 6px #1b212c,
    0 0 0 7px var(--border-strong);
}
.phone-screen {
  position: relative;
  height: min(560px, 68vh);
  border-radius: 36px;
  overflow: hidden;
  background: #000;
}
.phone-screen video, .phone-screen img { display: block; width: 100%; height: 100%; object-fit: cover; }
.island {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 30%;
  height: 22px;
  border-radius: 9999px;
  background: #000;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.04);
}
.phone-btn {
  position: absolute;
  width: 3px;
  border-radius: 2px;
  background: var(--border-strong);
}
.phone-btn.left { left: -9px; }
.phone-btn.right { right: -9px; top: 140px; height: 70px; }
.phone-btn.top { top: 110px; height: 34px; }
.phone-btn.mid { top: 160px; height: 56px; }
</style>
