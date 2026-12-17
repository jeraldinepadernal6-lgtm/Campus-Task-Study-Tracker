
<template>
  <div class="planner-layout">

    <!-- CSU Planner Header -->
    <header class="planner-header">
      <div class="logo-container">
       <img
  src="/images/csu-logo.jpg"
  alt="Caraga State University Logo"
  class="csu-logo"
/>  

        <div>
          <h2>CSU Planner</h2>
          <p>Caraga State University</p>
        </div>
      </div>
    </header>

    <!-- Page Content -->
    <main class="planner-content">
      <slot />
    </main>

  </div>
</template>

<style scoped>
.planner-layout {
  background-image: url('/images/campus-background.png');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  background-repeat: no-repeat;
}

.planner-header {
  display: flex;
  align-items: center;
  padding: 15px 25px;
  background: rgba(255, 255, 255, 0.95);
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 12px;
}

.csu-logo {
  width: 55px;
  height: 55px;
  object-fit: contain;
  display: block;
  background-color: white;
  border-radius: 50%;
  padding: 3px;
}

.logo-container h2 {
  font-size: 18px;
  font-weight: bold;
  color: #263b69;
}

.logo-container p {
  font-size: 12px;
  color: #64748b;
}

.planner-content {
  min-height: calc(100vh - 85px);
  padding: 20px;
  background: rgba(255, 255, 255, 0.10);
}
</style>

