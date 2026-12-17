
<script setup lang="ts">
const { user, logout } = usePlanner()
const route = useRoute()

const links = [
  ['Home', '/dashboard', '⌂'],
  ['Tasks', '/tasks', '☷'],
  ['Calendar', '/calendar', '▦'],
  ['Progress', '/progress', '⌁'],
  ['Resources', '/resources', '▣'],
  ['Settings', '/settings', '⚙']
]
</script>

<template>
  <div class="shell">
    <aside class="sidebar">

      <!-- CSU Planner Brand -->
      <div class="brand">
        <img
          src="/images/csu-logo.jpg"
          alt="Caraga State University Logo"
          class="brand-logo"
        />

        <div class="brand-text">
          CSU Planner
          <small>Caraga State University</small>
        </div>
      </div>

      <!-- Navigation -->
      <div>
        <div class="nav-label">MENU</div>

        <nav class="nav">
          <NuxtLink
            v-for="l in links"
            :key="l[1]"
            :to="l[1]"
          >
            {{ l[2] }} &nbsp; {{ l[0] }}
          </NuxtLink>
        </nav>
      </div>

      <div class="sidebar-foot">
        Go, CSUlans! 💚
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main">
      <header class="topbar">
        <input
          class="search"
          placeholder="⌕  Search tasks..."
          @keydown.enter="navigateTo('/tasks')"
        >

        <div class="topbar-actions">
          <NuxtLink to="/calendar" class="calendar-link">
            ▦
          </NuxtLink>

          <button
            @click="navigateTo('/settings')"
            class="profile-button"
          >
            <img
              v-if="user?.profileImage"
              :src="user.profileImage"
              alt="Profile"
            >

            <span v-else>
              {{ user?.name?.[0]?.toUpperCase() || 'U' }}
            </span>
          </button>
        </div>
      </header>

      <div
        class="content"
        :style="user?.backgroundImage
          ? {
              backgroundImage: `linear-gradient(#f0f2ffdd,#f0f2ffdd),url(${user.backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }
          : {}"
      >
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
}

.brand-logo {
  width: 45px;
  height: 45px;
  object-fit: contain;
  background: white;
  border-radius: 50%;
  padding: 3px;
  flex-shrink: 0;
}

.brand-text {
  font-size: 17px;
  font-weight: bold;
  color: #263b69;
}

.brand-text small {
  display: block;
  font-size: 11px;
  font-weight: normal;
  color: #64748b;
  margin-top: 3px;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.calendar-link {
  text-decoration: none;
}

.profile-button {
  border: 0;
  background: #edf1ff;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  overflow: hidden;
  padding: 0;
}

.profile-button img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
