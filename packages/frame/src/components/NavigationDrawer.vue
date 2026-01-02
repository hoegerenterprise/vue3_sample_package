<script setup lang="ts">
import { ref } from 'vue'
import type { MenuItem } from '../types'

interface Props {
  menuItems?: MenuItem[]
  permanent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  menuItems: () => [],
  permanent: true
})

const rail = ref(false)

const model = defineModel<boolean>({ default: true })

function hasChildren(item: MenuItem): boolean {
  return !!item.children && item.children.length > 0
}
</script>

<template>
  <v-navigation-drawer v-model="model" :rail="rail" :permanent="permanent">
    <v-list density="compact" nav>
      <template v-for="item in menuItems" :key="item.to || item.title">
        <v-divider v-if="item.divider" />

        <v-list-group v-else-if="hasChildren(item)" :value="item.title">
          <template v-slot:activator="{ props: activatorProps }">
            <v-list-item
              v-bind="activatorProps"
              :prepend-icon="item.icon"
              :title="item.title"
            />
          </template>

          <v-list-item
            v-for="child in item.children"
            :key="child.to"
            :to="child.to"
            :title="child.title"
            :prepend-icon="child.icon"
          />
        </v-list-group>

        <v-list-item
          v-else
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          exact
        />
      </template>
    </v-list>

    <template v-slot:append>
      <div class="pa-2">
        <v-btn
          block
          @click="rail = !rail"
          variant="text"
          :icon="rail ? 'mdi-chevron-right' : 'mdi-chevron-left'"
        />
      </div>
    </template>
  </v-navigation-drawer>
</template>
