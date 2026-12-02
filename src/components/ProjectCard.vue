<template>
  <Card class="group relative flex flex-col lg:flex-row gap-6 lg:gap-8 p-5 lg:p-6 transition-all hover:shadow-md hover:border-line-strong">
    <!-- Source code link -->
    <a
      v-if="project.externalLink"
      :href="project.externalLink"
      target="_blank"
      rel="noopener noreferrer"
      class="absolute top-4 right-4 z-10 text-muted-foreground hover:text-foreground transition-colors"
      :aria-label="`${project.title} source code`"
    >
      <BrandIcon v-if="project.externalType === 'github'" name="github" class="size-5" />
      <ExternalLink v-else class="size-5" />
    </a>

    <!-- Thumbnail -->
    <div class="w-full lg:w-64 h-48 shrink-0 overflow-hidden rounded-md border bg-muted">
      <img
        :src="project.image"
        :alt="`${project.title} preview`"
        loading="lazy"
        :class="['w-full h-full group-hover:scale-105 transition-transform duration-500', project.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover']"
      />
    </div>

    <!-- Content -->
    <div class="flex flex-col justify-between gap-4 w-full min-w-0">
      <div class="flex flex-col items-start gap-2">
        <Badge variant="outline" class="font-mono text-[10px] tracking-[0.06em] uppercase text-amber">{{ project.subtitle }}</Badge>
        <h3 class="font-display text-[20px] lg:text-[22px] font-semibold text-foreground pr-8 mt-1">{{ project.title }}</h3>
        <p class="text-[14px] text-muted-foreground leading-relaxed">{{ project.summary }}</p>
      </div>

      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap gap-1.5">
          <Badge v-for="tag in project.tags" :key="tag" variant="secondary" class="font-mono font-normal">{{ tag }}</Badge>
        </div>
        <span v-if="project.architectureMap" class="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber">
          <Workflow class="size-3.5" /> interactive architecture map inside
        </span>
        <div class="flex items-center justify-end gap-2">
          <Button v-if="project.demoLink" as-child variant="ghost" size="sm">
            <a :href="project.demoLink" target="_blank" rel="noopener noreferrer">
              <span class="size-1.5 rounded-full bg-teal" aria-hidden="true"></span> Live demo
            </a>
          </Button>
          <Button as-child size="sm">
            <router-link :to="{ name: 'ProjectDetails', params: { slug: project.slug } }">
              View details <ArrowRight />
            </router-link>
          </Button>
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ArrowRight, ExternalLink, Workflow } from '@lucide/vue'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import BrandIcon from '@/components/BrandIcon.vue'

defineProps({ project: { type: Object, required: true } })
</script>
