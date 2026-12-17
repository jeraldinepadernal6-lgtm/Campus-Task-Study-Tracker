
<script setup lang="ts">
const { token, user, api, load, logout } = usePlanner()

if (!token.value) {
  await navigateTo('/login')
}

await load()

const name = ref(user.value?.name || '')
const message = ref('')
const error = ref('')

// Update profile information
async function save() {
  try {
    user.value = await api('/profile', {
      method: 'PATCH',
      body: {
        name: name.value
      }
    })

    message.value = 'Profile updated.'
    error.value = ''
  } catch (e: any) {
    error.value = e?.data?.message || 'Could not save profile.'
    message.value = ''
  }
}

// Upload profile picture only
async function uploadAvatar(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  const body = new FormData()
  body.append('file', file)

  try {
    user.value = await api('/profile/upload/avatar', {
      method: 'POST',
      body
    })

    message.value = 'Profile picture updated successfully.'
    error.value = ''
  } catch (e: any) {
    error.value = e?.data?.message || 'Profile picture upload failed.'
    message.value = ''
  }
}
</script>

<template>
  <AppShell>
    <h1>Settings</h1>
    <p class="muted">Manage your account and profile.</p>

    <!-- Profile Settings -->
    <section class="panel">
      <h3>Profile</h3>

      <div class="profile-row">
        <img
          class="avatar"
          :src="user?.profileImage || 'https://placehold.co/100x100/e9edff/526ed4?text=User'"
          alt="Profile Picture"
        />

        <div>
          <b>{{ user?.name }}</b>
          <div class="muted">Profile picture</div>

          <input
            type="file"
            accept="image/*"
            @change="uploadAvatar"
          />
        </div>
      </div>

      <div class="field">
        <label>Display name</label>
        <input
          v-model="name"
          placeholder="Enter your name"
        />
      </div>

      <button class="btn" @click="save">
        Save profile
      </button>
    </section>

    <!-- Account Settings -->
    <section class="panel">
      <h3>Account</h3>

      <p class="muted">
        Signed in as {{ user?.email }}
      </p>

      <button class="btn danger" @click="logout">
        Sign out
      </button>
    </section>

    <p v-if="message" class="notice">
      {{ message }}
    </p>

    <p v-if="error" class="error">
      {{ error }}
    </p>
  </AppShell>
</template>
