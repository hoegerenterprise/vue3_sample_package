<script setup lang="ts">
import { useAppTheme } from '../composables/useAppTheme'

interface Props {
  title?: string
}

defineProps<Props>()

const emit = defineEmits<{
  toggleDrawer: []
}>()

const { isDark, toggleTheme } = useAppTheme()
</script>

<template>
  <v-app-bar color="secondary" dark>
    <v-app-bar-nav-icon @click="emit('toggleDrawer')"></v-app-bar-nav-icon>
    <v-toolbar-title>{{ title || 'Vue App' }}</v-toolbar-title>
    <v-spacer></v-spacer>

    <slot name="actions"></slot>

    <v-btn
      :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
      @click="toggleTheme"
      :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
    ></v-btn>
  </v-app-bar>
</template>
