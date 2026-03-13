<script setup>
import {reactive, ref } from 'vue'
import { useLoaderStore } from '@/stores/loader'
import { useAuthStore } from "@/stores/auth";
import { useRouter } from 'vue-router'
import  Loader  from "@/components/Loaders/Loader.vue";

const authStore = useAuthStore()
const loaderStore = useLoaderStore()

const router = useRouter()


const form = reactive({
    email: "",
    password: "",
});

const errors = reactive({
    email: "",
    password: "",
});

const handleLogin = async() => {
        await loaderStore.withLoader(async () => {
            const error = await authStore.login(form)

            if (error) {
                Object.assign(errors, error)
            } else {
                Object.keys(errors).forEach(key => errors[key] = '')
                router.push({ name: 'home' })
            }
        })
}
</script>

<template>
    <Loader v-if="loaderStore.loading" />
    <div class="auth-container">
        <h1>Login</h1>

        <form @submit.prevent="handleLogin">

            <div class="form-group">
                <label>Email</label>
                <input v-model="form.email" type="email" required />
                <small class="error" v-if="errors.email">{{ errors.email[0] }}</small>
            </div>

            <div class="form-group">
                <label>Password</label>
                <input v-model="form.password" type="password" required />
                <small class="error" v-if="errors.password">{{ errors.password[0] }}</small>
            </div>

            <button type="submit">Login</button>

            <p>
                Pas de compte ?
                <RouterLink to="/register">Créer un compte</RouterLink>
            </p>

        </form>
    </div>
</template>

<style scoped>

.error {
    color: red;
    font-size: 12px;
}

.auth-container {
    max-width: 400px;
    margin: 80px auto;
}

.form-group {
    margin-bottom: 15px;
    display: flex;
    flex-direction: column;
}

input {
    padding: 8px;
}

button {
    padding: 10px;
    width: 100%;
}
</style>