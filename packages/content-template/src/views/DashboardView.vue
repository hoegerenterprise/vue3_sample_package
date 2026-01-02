<script setup lang="ts">
import { ref } from 'vue'

const stats = ref([
  { title: 'Users', value: '1,234', icon: 'mdi-account-group', color: 'primary' },
  { title: 'Revenue', value: '$12,345', icon: 'mdi-currency-usd', color: 'success' },
  { title: 'Orders', value: '567', icon: 'mdi-cart', color: 'info' },
  { title: 'Growth', value: '+23%', icon: 'mdi-trending-up', color: 'warning' },
])
</script>

<template>
  <div>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-6">Dashboard</h1>
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="stat in stats" :key="stat.title" cols="12" sm="6" md="3">
        <v-card :color="stat.color" variant="tonal">
          <v-card-text>
            <div class="d-flex align-center justify-space-between">
              <div>
                <div class="text-caption text-medium-emphasis">{{ stat.title }}</div>
                <div class="text-h4 mt-2">{{ stat.value }}</div>
              </div>
              <v-icon :icon="stat.icon" size="48" class="opacity-50"></v-icon>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>Recent Activity</v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item
                prepend-icon="mdi-account-plus"
                title="New user registered"
                subtitle="2 minutes ago"
              ></v-list-item>
              <v-list-item
                prepend-icon="mdi-cart-check"
                title="Order completed"
                subtitle="15 minutes ago"
              ></v-list-item>
              <v-list-item
                prepend-icon="mdi-email"
                title="New message received"
                subtitle="1 hour ago"
              ></v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Quick Actions</v-card-title>
          <v-card-text>
            <v-btn block color="primary" class="mb-2" prepend-icon="mdi-plus">
              Add New Item
            </v-btn>
            <v-btn block color="secondary" class="mb-2" prepend-icon="mdi-file-export">
              Export Data
            </v-btn>
            <v-btn block color="info" prepend-icon="mdi-refresh">
              Refresh
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
