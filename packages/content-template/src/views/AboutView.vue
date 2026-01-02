<script setup lang="ts">
const features = [
  {
    title: 'Vue Router',
    description: 'Client-side routing for single-page applications',
    icon: 'mdi-routes',
  },
  {
    title: 'Pinia',
    description: 'Intuitive state management for Vue applications',
    icon: 'mdi-state-machine',
  },
  {
    title: 'Vite',
    description: 'Lightning-fast build tool and dev server',
    icon: 'mdi-lightning-bolt',
  },
  {
    title: 'TypeScript',
    description: 'Type-safe development with full IntelliSense',
    icon: 'mdi-language-typescript',
  },
]
</script>

<template>
  <div>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-4">About This Template</h1>
        <p class="text-body-1 mb-6">
          A modern Vue 3 application template with best practices and powerful tools built-in.
        </p>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <h2 class="text-h5 mb-4">Features</h2>
      </v-col>

      <v-col v-for="feature in features" :key="feature.title" cols="12" md="6">
        <v-card class="h-100">
          <v-card-text>
            <div class="d-flex align-center mb-2">
              <v-icon :icon="feature.icon" size="32" color="primary" class="mr-3"></v-icon>
              <h3 class="text-h6">{{ feature.title }}</h3>
            </div>
            <p class="text-body-2">{{ feature.description }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card color="primary" variant="tonal">
          <v-card-text>
            <h3 class="text-h6 mb-2">Getting Started</h3>
            <p class="text-body-2">
              This template is ready to use. Simply install dependencies with <code>npm install</code>
              and start the development server with <code>npm run dev</code>.
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
