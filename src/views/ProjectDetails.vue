<template>
  <div class="w-full flex flex-col">
    <div class="flex flex-col gap-10 px-4 pb-10 pt-6">
      <div class="flex flex-col items-start gap-3">
        <Badge v-if="project.subtitle" variant="outline" class="font-mono text-[10px] tracking-[0.06em] uppercase text-amber">{{ project.subtitle }}</Badge>
        <h1 class="font-display text-[32px] sm:text-[44px] font-bold tracking-[-0.01em] text-foreground">{{ project.title }}</h1>
      </div>

      <DeviceFrame :device="project.device" :src="project.background_image" :alt="`${project.title} preview`" />

      <div v-if="projectLinks.length" class="flex flex-row flex-wrap gap-3">
        <Button v-for="(link, i) in projectLinks" :key="link.href" as-child :variant="i === 0 ? 'default' : 'outline'">
          <a :href="link.href" target="_blank" rel="noopener noreferrer">
            <BrandIcon v-if="link.href.includes('github.com')" name="github" class="size-4" />
            {{ link.label }} <ArrowUpRight />
          </a>
        </Button>
      </div>

      <div class="flex flex-col">
        <p class="section-label mb-4">// Overview</p>
        <div class="project-description text-[15px] sm:text-[16px] text-muted-foreground leading-relaxed" v-html="project.description"></div>
      </div>

      <div v-if="project.gallery" class="flex flex-col">
        <p class="section-label mb-4">// Screenshots</p>
        <div :class="['grid gap-3', project.galleryLayout === 'phone' ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2']">
          <a v-for="shot in project.gallery" :key="shot.src" :href="shot.src" target="_blank" rel="noopener noreferrer"
            class="group block overflow-hidden rounded-md border hover:border-line-strong bg-muted transition-colors">
            <img :src="shot.src" :alt="shot.alt" loading="lazy"
              class="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500" />
          </a>
        </div>
      </div>

      <div v-if="project.architectureMap" class="flex flex-col">
        <p class="section-label mb-2.5">// System design</p>
        <h2 class="font-display text-[24px] sm:text-[28px] font-semibold text-foreground mb-2">{{ project.architectureMap.title }}</h2>
        <p class="text-[14px] sm:text-[15px] text-muted-foreground leading-relaxed mb-6">{{ project.architectureMap.intro }}</p>
        <ArchitectureMap :key="project.slug" :map="project.architectureMap.data" :aria-label="`Architecture map of ${project.title}`" />
      </div>

      <div v-if="project.decisions" class="flex flex-col">
        <p class="section-label mb-4">// {{ project.decisionsTitle || 'Technical decisions' }}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card v-for="decision in project.decisions" :key="decision.title" class="gap-2 p-5 transition-colors hover:border-line-strong">
            <h3 class="font-display text-[16px] font-semibold text-foreground">{{ decision.title }}</h3>
            <p class="text-[14px] text-muted-foreground leading-relaxed">{{ decision.text }}</p>
          </Card>
        </div>
      </div>

      <div class="flex flex-col">
        <p class="section-label mb-4">// Stack</p>
        <div class="flex flex-row flex-wrap gap-2">
          <Badge v-for="tech in project.technologies" :key="tech.name" variant="outline"
            class="gap-2 px-2.5 py-1 bg-card font-mono font-normal text-[12px] text-dim">
            <span v-if="tech.icon" class="icon-tile !size-5 p-0.5">
              <img :src="tech.icon" alt="" class="w-full h-full object-contain" />
            </span>
            {{ tech.name }}
          </Badge>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import ArchitectureMap from '../components/ArchitectureMap.vue'
import DeviceFrame from '../components/DeviceFrame.vue'
import BrandIcon from '@/components/BrandIcon.vue'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const props = defineProps({
  project: { type: Object, required: true },
  links: { type: Array, default: () => [] },
})

const projectLinks = computed(() => props.links || [])
</script>

<style scoped>
.project-description :deep(strong) { color: var(--foreground); font-weight: 600; }
.project-description :deep(code) { font-family: var(--font-mono); font-size: 0.9em; color: var(--brand); }
.project-description :deep(ul) { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
</style>
