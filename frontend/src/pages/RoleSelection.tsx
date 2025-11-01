import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
    UtensilsCrossed,
    ChefHat,
    Calculator,
    Package,
    Shield,
    Users,
    ArrowRight,
    LogOut,
    User
} from 'lucide-react'
import { useStaffStore } from '../stores/staffStore'
import BranchSwitcher from '../components/BranchSwitcher'
import BackButton from '../components/BackButton'

interface RoleCard {
    id: string
    title: string
    description: string
    icon: React.ComponentType<any>
    route: string
    color: string
}

const allRoles: Record<string, RoleCard> = {
    'garson': {
        id: 'garson',
        title: 'Garson',
        description: 'Masa ve sipariş yönetimi, tip takibi',
        icon: UtensilsCrossed,
        route: '/garson',
        color: 'bg-blue-500'
    },
    'mutfak': {
        id: 'mutfak',
        title: 'Mutfak/Müdür',
        description: 'Sipariş takibi ve operasyon yönetimi',
        icon: ChefHat,
        route: '/mutfak',
        color: 'bg-green-500'
    },
    'muhasebe': {
        id: 'muhasebe',
        title: 'Muhasebe',
        description: 'Fatura ve maliyet yönetimi',
        icon: Calculator,
        route: '/muhasebe',
        color: 'bg-orange-500'
    },
    'stok': {
        id: 'stok',
        title: 'Stok Yöneticisi',
        description: 'Stok ve reçete kontrolü',
        icon: Package,
        route: '/stok',
        color: 'bg-red-500'
    },
    'denetim': {
        id: 'denetim',
        title: 'Denetim',
        description: 'Kalite kontrol ve denetim işlemleri',
        icon: Shield,
        route: '/denetim',
        color: 'bg-indigo-500'
    },
    'ik': {
        id: 'ik',
        title: 'İnsan Kaynakları',
        description: 'Personel yönetimi ve bordro işlemleri',
        icon: Users,
        route: '/ik',
        color: 'bg-pink-500'
    }
}

const RoleSelection: React.FC = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const { currentStaff, staffRoles, logoutStaff } = useStaffStore()
    const [userRoles, setUserRoles] = useState<RoleCard[]>([])
    const [currentBranch, setCurrentBranch] = useState<any>(null)
    const [availableBranches, setAvailableBranches] = useState<any[]>([])

    // Get user roles and branch info from URL params or store
    useEffect(() => {
        const rolesParam = searchParams.get('roles')
        const branchId = searchParams.get('branchId')
        const branchName = searchParams.get('branchName')

        // Set current branch from URL
        if (branchId && branchName) {
            setCurrentBranch({
                branchId,
                branchName,
                roles: rolesParam ? rolesParam.split(',') : []
            })
        }

        // Get available branches from localStorage (staff data)
        const staffData = JSON.parse(localStorage.getItem('currentStaff') || 'null')
        if (staffData && staffData.authorizedBranches) {
            setAvailableBranches(staffData.authorizedBranches)
        }

        if (rolesParam) {
            const rolesList = rolesParam.split(',')
            const availableRoles = rolesList.map(roleId => allRoles[roleId]).filter(Boolean)
            setUserRoles(availableRoles)
        } else if (currentStaff && staffRoles.length > 0) {
            const availableRoles = staffRoles.map(sr => allRoles[sr.role]).filter(Boolean)
            setUserRoles(availableRoles)
        }
    }, [searchParams, currentStaff, staffRoles])

    const handleLogout = () => {
        logoutStaff()
        navigate('/branch-selection')
    }

    const handleBranchChange = (branch: any) => {
        // Update current branch
        setCurrentBranch(branch)

        // Update roles for new branch
        const availableRoles = branch.roles.map((roleId: string) => allRoles[roleId]).filter(Boolean)
        setUserRoles(availableRoles)

        // Update URL params
        const params = new URLSearchParams({
            staffName: searchParams.get('staffName') || 'Personel',
            branchName: branch.branchName,
            branchId: branch.branchId,
            roles: branch.roles.join(',')
        })

        navigate(`/role-selection?${params.toString()}`, { replace: true })
    }

    const handleBack = () => {
        navigate('/branch-selection')
    }

    const staffName = searchParams.get('staffName') || currentStaff?.fullName || 'Personel'
    const branchName = searchParams.get('branchName') || 'Demo Şube'

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-orange-100">
            {/* Header with User Info */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <BackButton onClick={handleBack} variant="minimal" />

                            <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                                <User className="w-5 h-5 text-white" />
                            </div>
                            <div className="hidden sm:block">
                                <h2 className="text-lg font-semibold text-gray-900">{staffName}</h2>
                                <p className="text-sm text-gray-500">{currentBranch?.branchName || branchName}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <BranchSwitcher
                                currentBranch={currentBranch}
                                availableBranches={availableBranches}
                                onBranchChange={handleBranchChange}
                                className="hidden sm:block"
                            />

                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-gray-50"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="hidden sm:inline">Çıkış</span>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Branch Switcher */}
                    <div className="sm:hidden pb-3">
                        <BranchSwitcher
                            currentBranch={currentBranch}
                            availableBranches={availableBranches}
                            onBranchChange={handleBranchChange}
                        />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="pt-12 pb-8">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-2xl">RA</span>
                        </div>
                    </div>

                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Restaurant AI
                    </h1>

                    <p className="text-xl text-gray-600 mb-2">
                        Akıllı Restoran Yönetim Sistemi
                    </p>

                    <p className="text-gray-500">
                        Rolünüzü seçerek sisteme giriş yapın
                    </p>
                </div>
            </div>

            {/* Role Cards */}
            <div className="max-w-6xl mx-auto px-4 pb-12">
                {userRoles.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                            <User className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Henüz rol atanmamış
                        </h3>
                        <p className="text-gray-600">
                            Yöneticinizle iletişime geçerek rol ataması yapılmasını talep edin.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {userRoles.map((role) => {
                            const IconComponent = role.icon

                            return (
                                <div
                                    key={role.id}
                                    onClick={() => navigate(role.route)}
                                    className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100"
                                >
                                    {/* Icon */}
                                    <div className={`w-16 h-16 ${role.color} rounded-xl flex items-center justify-center mb-6 shadow-md`}>
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>

                                    {/* Content */}
                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                            {role.title}
                                        </h3>

                                        <p className="text-gray-600 leading-relaxed">
                                            {role.description}
                                        </p>
                                    </div>

                                    {/* Action Button */}
                                    <div className="flex items-center justify-between">
                                        <span className="text-primary-600 font-semibold">
                                            Giriş Yap
                                        </span>

                                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                                            <ArrowRight className="w-5 h-5 text-primary-600" />
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="text-center pb-8">
                <p className="text-gray-400 text-sm">
                    Restaurant AI v1.0 - MVP Görsel Prototip
                </p>
            </div>
        </div>
    )
}

export default RoleSelection