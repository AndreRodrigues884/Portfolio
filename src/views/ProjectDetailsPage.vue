<template>
  <div>
    <Header />
    <div class="flex items-center pt-24 pb-2 px-4">
      <Button variant="ghost" size="sm" class="-ml-3 text-muted-foreground" @click="goBack">
        <ArrowLeft /> All projects
      </Button>
    </div>
    <ProjectDetails v-if="project" :project="project" :links="links" />
    <div v-else class="px-4 pb-8 font-mono text-[14px] text-muted-foreground">// Project not found.</div>
    <Footer />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ArrowLeft } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useRoute, useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import ProjectDetails from './ProjectDetails.vue'
import { projects } from '../data/projects.js'

const route = useRoute()
const router = useRouter()

const project = computed(() =>
  projects.find(p => p.slug === String(route.params.slug || '').toLowerCase())
)

const links = computed(() => {
  if (!project.value) return []
  const list = []
  if (project.value.demoLink) {
    list.push({ label: 'Live Demo', href: project.value.demoLink })
  }
  if (project.value.externalLink) {
    const label = project.value.externalType === 'github' ? 'See code on GitHub' : 'Source code'
    list.push({ label, href: project.value.externalLink })
  }
  return list
})

function goBack() {
  router.push('/projects')
}
</script>
