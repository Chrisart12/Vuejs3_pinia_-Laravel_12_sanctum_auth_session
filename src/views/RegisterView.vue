<script setup>
import { useRouter, RouterLink } from "vue-router";
import { reactive, ref } from "vue";
import  Loader  from "@/components/Loaders/Loader.vue";
import { useLoaderStore } from '@/stores/loader'
import { useAuthStore } from "@/stores/auth";


const authStore = useAuthStore()
const loaderStore = useLoaderStore()

const router = useRouter()


const form = reactive({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
});

const errors = reactive({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
});

const handleRegister =  async() => {
    if (form.password !== form.password_confirmation) {
        alert("Les mots de passe ne correspondent pas");
        return;
    }

    await loaderStore.withLoader(async () => {
        const error = await authStore.register(form)

       if (error) {
            Object.assign(errors, error)
        } else {
            Object.keys(errors).forEach(key => errors[key] = '')
            router.push({ name: 'home' })
        }
    })
};


</script>

<template>

    <Loader v-if="loaderStore.loading" />

    <div class="auth-container">
        <h1>Register</h1>
        <form @submit.prevent="handleRegister">
            <div class="form-group">
                <label>Name</label>
                <input v-model="form.name" type="text" required />
                <small class="error" v-if="errors.name">{{ errors.name[0] }}</small>
            </div>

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

            <div class="form-group">
                <label>Confirm password</label>
                <input v-model="form.password_confirmation" type="password" required />
                <small class="error" v-if="errors.password_confirmation">{{ errors.password_confirmation }}</small>
            </div>

            <button type="submit">Register</button>

            <p>
                Déjà un compte ?
                <RouterLink to="/login">Se connecter</RouterLink>
            </p>
        </form>
    </div>
</template>
<style scoped>

.error {
    color: red;
    font-size: 12px;
}

.auth-container{
  max-width:400px;
  margin:80px auto;
}

.form-group{
  margin-bottom:15px;
  display:flex;
  flex-direction:column;
}

input{
  padding:8px;
}

button{
  padding:10px;
  width:100%;
}

</style>
