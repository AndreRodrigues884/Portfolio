<template>
  <Header />

  <div class="flex flex-col pt-24 pb-8 px-4">
    <Button as-child variant="ghost" size="sm" class="self-start -ml-3 mb-8 text-muted-foreground">
      <router-link to="/"><ArrowLeft /> Back</router-link>
    </Button>
    <p class="section-label mb-2.5">// All work</p>
    <h1 class="font-display text-[32px] sm:text-[40px] font-semibold text-foreground">Projects</h1>
  </div>

  <section class="flex flex-col gap-6 max-w-5xl mx-auto w-full px-4" aria-labelledby="featured-title">
    <h2 id="featured-title" class="section-label">// Featured</h2>
    <ProjectCard v-for="project in featured" :key="project.id" :project="project" />
  </section>

  <section v-if="others.length" class="flex flex-col gap-6 max-w-5xl mx-auto w-full px-4 pt-14 pb-16" aria-labelledby="more-title">
    <h2 id="more-title" class="section-label">// More projects</h2>
    <ProjectCard v-for="project in others" :key="project.id" :project="project" />
  </section>

  <Footer />
</template>

<script setup>
import { ArrowLeft } from '@lucide/vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { Button } from '@/components/ui/button'
import { projects, FEATURED } from '../data/projects.js'

const featured = FEATURED.map(slug => projects.find(p => p.slug === slug)).filter(Boolean)
const others = projects.filter(p => !FEATURED.includes(p.slug))
</script>
