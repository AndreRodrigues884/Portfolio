<template>
  <header class="fixed top-0 left-0 w-full flex items-center justify-between px-4 sm:px-6 lg:px-12 h-16 bg-background/80 backdrop-blur-md z-50 border-b">
    <router-link to="/" class="font-mono text-[13px] tracking-[0.08em] text-teal hover:text-teal-hover transition-colors" aria-label="Home">
      A.R.
    </router-link>

    <div class="flex items-center gap-1">
      <!-- Desktop nav -->
      <nav class="hidden sm:flex items-center gap-1" aria-label="Main">
        <Button v-for="item in nav" :key="item.to" as-child variant="ghost" size="sm"
          :class="isActive(item.to) ? 'text-foreground' : 'text-muted-foreground'">
          <router-link :to="item.to" :aria-current="isActive(item.to) ? 'page' : undefined">{{ item.label }}</router-link>
        </Button>
      </nav>

      <Button variant="ghost" size="icon-sm" :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'" @click="toggle">
        <Sun v-if="isDark" />
        <Moon v-else />
      </Button>

      <!-- Mobile menu -->
      <div ref="menuRef" class="relative sm:hidden">
        <Button variant="outline" size="icon-sm" :aria-expanded="isOpen" aria-label="Menu" @click="isOpen = !isOpen">
          <X v-if="isOpen" />
          <Menu v-else />
        </Button>

        <Transition name="dropdown">
          <nav v-if="isOpen" aria-label="Main"
            class="absolute right-0 mt-2 min-w-[160px] rounded-md border bg-popover p-1 shadow-md z-50">
            <router-link v-for="item in nav" :key="item.to" :to="item.to" @click="isOpen = false"
              class="block rounded-sm px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
              {{ item.label }}
            </router-link>
          </nav>
        </Transition>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Sun, Moon, Menu, X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/composables/useTheme'

const nav = [
  { to: '/projects', label: 'Projects' },
  { to: '/aboutme', label: 'About' },
]

const route = useRoute()
const { isDark, toggle } = useTheme()
const isOpen = ref(false)
const menuRef = ref(null)

const isActive = (to) => route.path.startsWith(to)

function handleOutsideClick(e) {
  if (menuRef.value && !menuRef.value.contains(e.target)) isOpen.value = false
}

onMounted(() => document.addEventListener('click', handleOutsideClick))
onUnmounted(() => document.removeEventListener('click', handleOutsideClick))
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
