<script setup>

import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth';
import{ useRouter } from 'vue-router';

const authStore = useAuthStore()
const router = useRouter()

const logout = async () => {
    const logoutError = await authStore.logout()
    if (logoutError) {
        console.error('Logout failed:', logoutError)
    } else {
        router.push({ name: 'home' })
    }
}

</script>

<template>
    <div class="layout">

        <header class="navbar">
            <nav class="nav">
                <div>
                    <RouterLink to="/">Home</RouterLink>
                    <RouterLink to="/about">About</RouterLink>
                    <RouterLink to="/contact">Contact</RouterLink>
                    <RouterLink to="/profile">profile</RouterLink>
                </div>
                <div v-if="authStore.isAuthenticated">
                    <span style="color: white;">Welcome, {{ authStore.user.name }}</span>
                    <button @click="logout">Logout</button>
                </div>
                <div v-else>
                    <RouterLink to="/login">Login</RouterLink>
                    <RouterLink to="/register">Register</RouterLink>
                </div>
            </nav>
        </header>

        <main class="content">
            <RouterView />
        </main>

        <footer class="footer">
            <p>© 2026 My App</p>
        </footer>

    </div>
</template>

<style scoped>

.nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.layout {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.navbar {
    background: #222;
    padding: 15px;
}

.navbar a {
    color: white;
    margin-right: 15px;
    text-decoration: none;
}

.content {
    flex: 1;
    padding: 30px;
}

.footer {
    background: #eee;
    padding: 10px;
    text-align: center;
}
</style>