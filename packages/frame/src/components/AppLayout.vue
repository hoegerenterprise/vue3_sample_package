<script setup lang="ts">
import { ref } from 'vue'
import AppBar from './AppBar.vue'
import NavigationDrawer from './NavigationDrawer.vue'
import { useNavigation } from '../composables/useNavigation'

interface Props {
  title?: string
  permanent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Vue App',
  permanent: true
})

const drawer = ref(true)
const { menuItems } = useNavigation()

function toggleDrawer() {
  drawer.value = !drawer.value
}
</script>

<template>
  <v-app>
    <AppBar :title="title" @toggle-drawer="toggleDrawer">
      <template #actions>
        <slot name="app-bar-actions"></slot>
      </template>
    </AppBar>

    <NavigationDrawer
      v-model="drawer"
      :menu-items="menuItems"
      :permanent="permanent"
    />

    <v-main>
      <v-container fluid>
        <slot>
          <router-view />
        </slot>
      </v-container>
    </v-main>
  </v-app>
</template>
