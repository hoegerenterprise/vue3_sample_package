<script setup lang="ts">
//
</script>

<template>
  <div>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-4">Welcome to Your Vue App</h1>
        <p class="text-body-1 mb-6">
          This is a clean Vue 3 template with Vuetify, Vue Router, and Pinia pre-configured.
        </p>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Vue 3</v-card-title>
          <v-card-text>
            Built with the latest Vue 3 Composition API for optimal performance and developer experience.
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Vuetify 3</v-card-title>
          <v-card-text>
            Material Design component framework with dark mode support and customizable themes.
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>TypeScript</v-card-title>
          <v-card-text>
            Fully typed with TypeScript for better code quality and developer tooling.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-alert type="info" variant="tonal">
          Get started by editing the files in the <code>src/</code> directory. This template includes
          routing, state management, and a beautiful UI out of the box.
        </v-alert>
      </v-col>
    </v-row>
  </div>
</template>
