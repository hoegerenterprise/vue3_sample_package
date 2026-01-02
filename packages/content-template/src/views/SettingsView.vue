<script setup lang="ts">
import { ref } from 'vue'
import { useAppTheme } from '@scope/frame'

const { isDark, toggleTheme } = useAppTheme()

const notifications = ref(true)
const emailAlerts = ref(false)
const autoSave = ref(true)
</script>

<template>
  <div>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-6">Settings</h1>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="8">
        <v-card class="mb-4">
          <v-card-title>Appearance</v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon :icon="isDark ? 'mdi-weather-night' : 'mdi-weather-sunny'"></v-icon>
                </template>
                <v-list-item-title>Dark Mode</v-list-item-title>
                <v-list-item-subtitle>
                  {{ isDark ? 'Dark theme enabled' : 'Light theme enabled' }}
                </v-list-item-subtitle>
                <template v-slot:append>
                  <v-switch
                    :model-value="isDark"
                    @update:model-value="toggleTheme"
                    hide-details
                    color="primary"
                  ></v-switch>
                </template>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>

        <v-card class="mb-4">
          <v-card-title>Notifications</v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-bell"></v-icon>
                </template>
                <v-list-item-title>Push Notifications</v-list-item-title>
                <v-list-item-subtitle>Receive push notifications</v-list-item-subtitle>
                <template v-slot:append>
                  <v-switch v-model="notifications" hide-details color="primary"></v-switch>
                </template>
              </v-list-item>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-email"></v-icon>
                </template>
                <v-list-item-title>Email Alerts</v-list-item-title>
                <v-list-item-subtitle>Receive email notifications</v-list-item-subtitle>
                <template v-slot:append>
                  <v-switch v-model="emailAlerts" hide-details color="primary"></v-switch>
                </template>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>

        <v-card>
          <v-card-title>Preferences</v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-content-save-auto"></v-icon>
                </template>
                <v-list-item-title>Auto Save</v-list-item-title>
                <v-list-item-subtitle>Automatically save changes</v-list-item-subtitle>
                <template v-slot:append>
                  <v-switch v-model="autoSave" hide-details color="primary"></v-switch>
                </template>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Account</v-card-title>
          <v-card-text>
            <v-btn block color="primary" class="mb-2" prepend-icon="mdi-account-edit">
              Edit Profile
            </v-btn>
            <v-btn block color="secondary" class="mb-2" prepend-icon="mdi-lock-reset">
              Change Password
            </v-btn>
            <v-btn block color="error" prepend-icon="mdi-logout" variant="outlined">
              Sign Out
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
