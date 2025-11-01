import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Types
interface Restaurant {
    id: string
    name: string
    address?: string
    phone?: string
    email?: string
}

interface Branch {
    id: string
    restaurant_id: string
    name: string
    address?: string
    is_active: boolean
}

interface User {
    id: string
    restaurant_id: string
    branch_id?: string
    role: 'garson' | 'mutfak' | 'isletme' | 'muhasebe' | 'stok'
    full_name?: string
}

interface AuthState {
    // Current session
    currentRestaurant: Restaurant | null
    currentBranch: Branch | null
    currentUser: User | null
    availableBranches: Branch[]
    token: string | null

    // Authentication methods
    loginRestaurant: (restaurantId?: string, password?: string) => Promise<{ success: boolean; error?: string }>
    selectBranch: (branchId: string, password: string) => Promise<{ success: boolean; error?: string }>
    logout: () => void

    // Setters
    setRestaurant: (restaurant: Restaurant, branches: Branch[], token: string) => void
    setBranch: (branch: Branch, token: string) => void
    setUser: (user: User) => void
}

const API_BASE = 'http://localhost:5000/api'

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            // Initial state
            currentRestaurant: null,
            currentBranch: null,
            currentUser: null,
            availableBranches: [],
            token: null,

            // Restaurant login
            loginRestaurant: async (restaurantId?: string, password?: string) => {
                try {
                    const response = await fetch(`${API_BASE}/auth/restaurant-login`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ restaurantId, password }),
                    })

                    const data = await response.json()

                    if (!response.ok) {
                        return { success: false, error: data.message || 'Giriş başarısız' }
                    }

                    // Store restaurant and branches
                    set({
                        currentRestaurant: data.data.restaurant,
                        availableBranches: data.data.branches,
                        token: data.data.token,
                    })

                    return { success: true }
                } catch (error) {
                    console.error('Restaurant login error:', error)
                    return { success: false, error: 'Bağlantı hatası' }
                }
            },

            // Branch selection
            selectBranch: async (branchId: string, password: string) => {
                try {
                    const response = await fetch(`${API_BASE}/auth/branch-login`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ branchId, password }),
                    })

                    const data = await response.json()

                    if (!response.ok) {
                        return { success: false, error: data.message || 'Şube girişi başarısız' }
                    }

                    // Store branch
                    set({
                        currentBranch: data.data.branch,
                        token: data.data.token,
                    })

                    return { success: true }
                } catch (error) {
                    console.error('Branch login error:', error)
                    return { success: false, error: 'Bağlantı hatası' }
                }
            },

            // Logout
            logout: () => {
                set({
                    currentRestaurant: null,
                    currentBranch: null,
                    currentUser: null,
                    availableBranches: [],
                    token: null,
                })
            },

            // Setters
            setRestaurant: (restaurant: Restaurant, branches: Branch[], token: string) => {
                set({
                    currentRestaurant: restaurant,
                    availableBranches: branches,
                    token,
                })
            },

            setBranch: (branch: Branch, token: string) => {
                set({
                    currentBranch: branch,
                    token,
                })
            },

            setUser: (user: User) => {
                set({
                    currentUser: user,
                })
            },
        }),
        {
            name: 'restaurant-auth-storage',
            partialize: (state) => ({
                currentRestaurant: state.currentRestaurant,
                currentBranch: state.currentBranch,
                currentUser: state.currentUser,
                availableBranches: state.availableBranches,
                token: state.token,
            }),
        }
    )
)