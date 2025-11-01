import { create } from 'zustand'

type NavigationStep = 'landing' | 'restaurant-login' | 'branch-selection' | 'role-selection' | 'dashboard'

interface UIState {
    // Loading states
    isLoading: boolean
    isRestaurantLoginLoading: boolean
    isBranchLoginLoading: boolean

    // Error handling
    error: string | null
    restaurantLoginError: string | null
    branchLoginError: string | null

    // Navigation
    currentStep: NavigationStep

    // Actions
    setLoading: (loading: boolean) => void
    setRestaurantLoginLoading: (loading: boolean) => void
    setBranchLoginLoading: (loading: boolean) => void

    setError: (error: string | null) => void
    setRestaurantLoginError: (error: string | null) => void
    setBranchLoginError: (error: string | null) => void

    setStep: (step: NavigationStep) => void
    clearErrors: () => void
}

export const useUIStore = create<UIState>((set) => ({
    // Initial state
    isLoading: false,
    isRestaurantLoginLoading: false,
    isBranchLoginLoading: false,

    error: null,
    restaurantLoginError: null,
    branchLoginError: null,

    currentStep: 'landing',

    // Loading actions
    setLoading: (loading: boolean) => set({ isLoading: loading }),
    setRestaurantLoginLoading: (loading: boolean) => set({ isRestaurantLoginLoading: loading }),
    setBranchLoginLoading: (loading: boolean) => set({ isBranchLoginLoading: loading }),

    // Error actions
    setError: (error: string | null) => set({ error }),
    setRestaurantLoginError: (error: string | null) => set({ restaurantLoginError: error }),
    setBranchLoginError: (error: string | null) => set({ branchLoginError: error }),

    // Navigation actions
    setStep: (step: NavigationStep) => set({ currentStep: step }),

    // Clear all errors
    clearErrors: () => set({
        error: null,
        restaurantLoginError: null,
        branchLoginError: null
    }),
}))