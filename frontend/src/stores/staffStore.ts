import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Types
interface Staff {
    id: string
    staffNumber: string
    fullName: string
    email?: string
    phone?: string
    isActive: boolean
    branchId: string
}

interface StaffRole {
    role: string
    isAuthorized: boolean
    grantedBy: string
    grantedAt: string
}

interface ActivityLog {
    id: string
    staffId: string
    staffName?: string
    actionType: string
    actionDescription: string
    targetResource?: string
    status: 'success' | 'error' | 'warning'
    ipAddress?: string
    createdAt: string
}

interface Task {
    id: string
    assignedTo: string
    assignedBy: string
    branchId: string
    title: string
    description?: string
    priority: 'low' | 'medium' | 'high' | 'urgent'
    status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
    dueDate?: string
    completedAt?: string
    createdAt: string
}

interface StaffState {
    // Current staff session
    currentStaff: Staff | null
    staffRoles: StaffRole[]
    selectedRole: string | null

    // Staff management (for managers)
    allStaff: Staff[]

    // Activity tracking
    activityLogs: ActivityLog[]

    // Task management
    tasks: Task[]

    // Loading states
    isStaffLoginLoading: boolean
    isRoleSelectLoading: boolean
    isActivitiesLoading: boolean

    // Error states
    staffLoginError: string | null
    roleSelectError: string | null

    // Staff authentication methods
    loginStaff: (branchId: string, staffNumber?: string, password?: string) => Promise<{ success: boolean; error?: string }>
    selectRole: (staffId: string, role: string) => Promise<{ success: boolean; error?: string; redirectUrl?: string }>
    logoutStaff: () => void

    // Activity methods
    logActivity: (activity: Omit<ActivityLog, 'id' | 'createdAt'>) => Promise<void>
    fetchActivities: (filters?: { branchId?: string; staffId?: string; dateRange?: string }) => Promise<void>

    // Setters
    setCurrentStaff: (staff: Staff, roles: StaffRole[], token: string) => void
    setSelectedRole: (role: string) => void
    setStaffLoginLoading: (loading: boolean) => void
    setRoleSelectLoading: (loading: boolean) => void
    setStaffLoginError: (error: string | null) => void
    setRoleSelectError: (error: string | null) => void
}

const API_BASE = 'http://localhost:5000/api'

export const useStaffStore = create<StaffState>()(
    persist(
        (set, get) => ({
            // Initial state
            currentStaff: null,
            staffRoles: [],
            selectedRole: null,
            allStaff: [],
            activityLogs: [],
            tasks: [],

            isStaffLoginLoading: false,
            isRoleSelectLoading: false,
            isActivitiesLoading: false,

            staffLoginError: null,
            roleSelectError: null,

            // Staff login
            loginStaff: async (branchId: string, staffNumber?: string, password?: string) => {
                set({ isStaffLoginLoading: true, staffLoginError: null })

                try {
                    const response = await fetch(`${API_BASE}/auth/staff-login`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ branchId, staffNumber, password }),
                    })

                    const data = await response.json()

                    if (!response.ok) {
                        set({ isStaffLoginLoading: false, staffLoginError: data.message || 'Giriş başarısız' })
                        return { success: false, error: data.message || 'Giriş başarısız' }
                    }

                    // Store staff data
                    set({
                        currentStaff: data.data.staff,
                        staffRoles: data.data.authorizedRoles,
                        isStaffLoginLoading: false,
                        staffLoginError: null
                    })

                    // Log activity
                    await get().logActivity({
                        staffId: data.data.staff.id,
                        actionType: 'STAFF_LOGIN',
                        actionDescription: 'Personel sisteme giriş yaptı',
                        status: 'success'
                    })

                    return { success: true }
                } catch (error) {
                    console.error('Staff login error:', error)
                    set({ isStaffLoginLoading: false, staffLoginError: 'Bağlantı hatası' })
                    return { success: false, error: 'Bağlantı hatası' }
                }
            },

            // Role selection
            selectRole: async (staffId: string, role: string) => {
                set({ isRoleSelectLoading: true, roleSelectError: null })

                try {
                    const response = await fetch(`${API_BASE}/auth/role-select`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ staffId, role }),
                    })

                    const data = await response.json()

                    if (!response.ok) {
                        set({ isRoleSelectLoading: false, roleSelectError: data.message || 'Rol seçimi başarısız' })
                        return { success: false, error: data.message || 'Rol seçimi başarısız' }
                    }

                    // Store selected role
                    set({
                        selectedRole: role,
                        isRoleSelectLoading: false,
                        roleSelectError: null
                    })

                    // Log activity
                    await get().logActivity({
                        staffId: staffId,
                        actionType: 'ROLE_SELECT',
                        actionDescription: `${role} rolünü seçti`,
                        targetResource: role,
                        status: 'success'
                    })

                    return {
                        success: true,
                        redirectUrl: data.data.redirectUrl
                    }
                } catch (error) {
                    console.error('Role select error:', error)
                    set({ isRoleSelectLoading: false, roleSelectError: 'Bağlantı hatası' })
                    return { success: false, error: 'Bağlantı hatası' }
                }
            },

            // Logout
            logoutStaff: () => {
                const currentStaff = get().currentStaff

                if (currentStaff) {
                    // Log activity before clearing state
                    get().logActivity({
                        staffId: currentStaff.id,
                        actionType: 'STAFF_LOGOUT',
                        actionDescription: 'Personel sistemden çıkış yaptı',
                        status: 'success'
                    })
                }

                set({
                    currentStaff: null,
                    staffRoles: [],
                    selectedRole: null,
                    staffLoginError: null,
                    roleSelectError: null
                })
            },

            // Activity logging
            logActivity: async (activity: Omit<ActivityLog, 'id' | 'createdAt'>) => {
                try {
                    const response = await fetch(`${API_BASE}/activities`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            staffId: activity.staffId,
                            actionType: activity.actionType,
                            actionDescription: activity.actionDescription,
                            targetResource: activity.targetResource,
                            status: activity.status
                        }),
                    })

                    if (response.ok) {
                        const data = await response.json()
                        // Add to local activities
                        set(state => ({
                            activityLogs: [data.data, ...state.activityLogs].slice(0, 100) // Keep last 100
                        }))
                    }
                } catch (error) {
                    console.error('Activity logging error:', error)
                }
            },

            // Fetch activities
            fetchActivities: async (filters = {}) => {
                set({ isActivitiesLoading: true })

                try {
                    const params = new URLSearchParams()
                    if (filters.branchId) params.append('branchId', filters.branchId)
                    if (filters.staffId) params.append('staffId', filters.staffId)
                    if (filters.dateRange) params.append('dateRange', filters.dateRange)

                    const response = await fetch(`${API_BASE}/activities?${params}`)
                    const data = await response.json()

                    if (response.ok) {
                        set({
                            activityLogs: data.data,
                            isActivitiesLoading: false
                        })
                    }
                } catch (error) {
                    console.error('Fetch activities error:', error)
                    set({ isActivitiesLoading: false })
                }
            },

            // Setters
            setCurrentStaff: (staff: Staff, roles: StaffRole[], token: string) => {
                set({
                    currentStaff: staff,
                    staffRoles: roles
                })
            },

            setSelectedRole: (role: string) => {
                set({ selectedRole: role })
            },

            setStaffLoginLoading: (loading: boolean) => {
                set({ isStaffLoginLoading: loading })
            },

            setRoleSelectLoading: (loading: boolean) => {
                set({ isRoleSelectLoading: loading })
            },

            setStaffLoginError: (error: string | null) => {
                set({ staffLoginError: error })
            },

            setRoleSelectError: (error: string | null) => {
                set({ roleSelectError: error })
            },
        }),
        {
            name: 'staff-storage',
            partialize: (state) => ({
                currentStaff: state.currentStaff,
                staffRoles: state.staffRoles,
                selectedRole: state.selectedRole,
                activityLogs: state.activityLogs.slice(0, 50) // Persist only last 50 activities
            }),
        }
    )
)