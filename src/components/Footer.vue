<template>
  <footer id="contact" class="flex flex-col items-start w-full mt-24 px-4">
    <Separator class="mb-14" />
    <p class="section-label mb-2.5">// Contact</p>
    <h2 class="font-display text-[28px] sm:text-[36px] font-semibold text-foreground">Get in touch</h2>
    <p class="text-[15px] text-muted-foreground mt-2 max-w-[48ch]">
      Open to Software Engineer roles. The fastest way to reach me is by email.
    </p>

    <div class="flex flex-wrap gap-3 mt-8">
      <Button as-child variant="outline" size="lg">
        <a :href="profile.github" target="_blank" rel="noopener noreferrer">
          <BrandIcon name="github" class="size-4" /> GitHub
        </a>
      </Button>
      <Button as-child variant="outline" size="lg">
        <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer">
          <BrandIcon name="linkedin" class="size-4" /> LinkedIn
        </a>
      </Button>
      <Button as-child variant="outline" size="lg">
        <a :href="`mailto:${profile.email}`">
          <Mail /> Email me
        </a>
      </Button>
    </div>

    <a :href="cvUrl" target="_blank" rel="noopener noreferrer" class="mono-link mt-6">
      <FileText class="size-3.5" /> Download CV (PDF)
    </a>
  </footer>
</template>

<script setup>
import { Mail, FileText } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import BrandIcon from '@/components/BrandIcon.vue'
import { profile } from '@/data/profile.js'

// public/ files are served under the app's base path (/Portfolio/)
const cvUrl = `${import.meta.env.BASE_URL}${profile.cv}`
</script>
