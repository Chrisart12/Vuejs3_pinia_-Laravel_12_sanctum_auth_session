import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from '@/services/axios'
import { extractErrors } from '@/utils/extractErrors' // Permet d'extraire les erreurs de manière cohérente

export const useAuthStore = defineStore('auth', () => {

  // Fonction pour obtenir le cookie CSRF, nécessaire pour les requêtes d'authentification
  const getCsrfCookie = () => axios.get('/sanctum/csrf-cookie')

  const user = ref(null)
  const authenticated = ref(false)
  const isAuthResolved = ref(false)

  const isAuthenticated = computed(() => authenticated.value)

  const setAuthenticated = (value) => {
    authenticated.value = value
  }

  const setUser = (userData) => {
    user.value = userData
  }

  const login = async (credentials) => {
    // Obtenir le cookie CSRF avant d'essayer de s'inscrire
    // Cela garantit que le token CSRF est présent pour la requête d'inscription
    await getCsrfCookie()
    try {
        await axios.post('/login', credentials)
        await attempt()
        return null
    } catch (errors) {
        console.error('Login error:', errors)
        return extractErrors(errors)
    }
    
  }

  const register = async(credentials) => {
      // Obtenir le cookie CSRF avant d'essayer de s'inscrire
      // Cela garantit que le token CSRF est présent pour la requête d'inscription 
      await getCsrfCookie()

      try {
          await axios.post('/register', credentials)
          await attempt()
          return null
      } catch (errors) {
          return extractErrors(errors)
      }
      
  }

  const logout = async() => {
    try {
        await axios.post('/logout')
        setUser(null)
        setAuthenticated(false)
        return null
    } catch (errors) {
        return extractErrors(errors)
    }
  }

  const attempt = async () => {
    try {
      // Simulate an API call to check authentication status
      const response = await axios.get('/api/user'); 
      setUser(response.data)
      setAuthenticated(true)
    } catch (erreurs ) {
      setUser(null)
      setAuthenticated(false)
      // Nous ne retournons pas les erreurs ici, car cette fonction est principalement utilisée pour vérifier l'état d'authentification au démarrage de l'application
    } finally {
        isAuthResolved.value = true
    }
  }

  return {
    user,
    authenticated,
    isAuthResolved,
    isAuthenticated,
    setAuthenticated,
    setUser,
    login,
    register,
    logout,
    attempt
  }


})
