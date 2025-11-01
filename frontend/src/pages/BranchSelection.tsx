import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    ArrowLeft,
    Building2,
    Key,
    Settings,
    Users,
    Loader2,
    AlertCircle
} from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { useUIStore } from '../stores/uiStore'

const BranchSelection: React.FC = () => {
    const navigate = useNavigate()
    const {
        currentRestaurant,
        availableBranches,
        logout
    } = useAuthStore()

    const {
        isBranchLoginLoading,
        branchLoginError,
        setBranchLoginLoading,
        setBranchLoginError
    } = useUIStore()

    const [staffNumber, setStaffNumber] = useState<string>('')
    const [password, setPassword] = useState<string>('')

    // Redirect if no restaurant data
    useEffect(() => {
        if (!currentRestaurant || !availableBranches.length) {
            navigate('/restaurant-login')
        }
    }, [currentRestaurant, availableBranches, navigate])



    const handleManagerPanel = () => {
        navigate(`/manager-login?branchId=branch-1&branchName=${encodeURIComponent('Demo Şube')}`)
    }

    const getApiBase = () => {
        return window.location.hostname === 'localhost'
            ? 'http://localhost:5000/api'
            : `http://${window.location.hostname}:5000/api`
    }

    const handleStaffLogin = async () => {
        setBranchLoginError(null)
        setBranchLoginLoading(true)

        try {
            const response = await fetch(`${getApiBase()}/auth/staff-login-new`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    staffNumber: staffNumber,
                    password: password
                }),
            })

            const data = await response.json()

            if (response.ok && data.status === 'success') {
                const staffData = data.data.staff

                // Store staff data in localStorage
                localStorage.setItem('currentStaff', JSON.stringify(staffData))

                // Handle both single and multiple branches
                if (staffData.authorizedBranches && staffData.authorizedBranches.length > 0) {
                    // Use last selected branch or first available branch
                    const selectedBranch = staffData.authorizedBranches.find((b: any) => b.branchId === staffData.lastSelectedBranch)
                        || staffData.authorizedBranches[0]

                    const params = new URLSearchParams({
                        staffName: staffData.fullName,
                        branchName: selectedBranch.branchName,
                        branchId: selectedBranch.branchId,
                        roles: selectedBranch.roles.join(',')
                    })

                    navigate(`/role-selection?${params.toString()}`)
                } else if (false) { // Remove this condition
                    // Single branch - go directly to role selection
                    const branch = staffData.authorizedBranches[0]
                    const params = new URLSearchParams({
                        staffName: staffData.fullName,
                        branchName: branch.branchName,
                        branchId: branch.branchId,
                        roles: branch.roles.join(',')
                    })

                    navigate(`/role-selection?${params.toString()}`)
                } else {
                    setBranchLoginError('Henüz şube yetkisi atanmamış')
                }
            } else {
                setBranchLoginError(data.message || 'Giriş başarısız')
            }
        } catch (error) {
            console.error('Staff login error:', error)
            setBranchLoginError('Bağlantı hatası')
        } finally {
            setBranchLoginLoading(false)
        }
    }

    const handleLogout = () => {
        logout()
        navigate('/restaurant-login')
    }

    if (!currentRestaurant) {
        return null
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-orange-100">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Çıkış Yap</span>
                        </button>

                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">RA</span>
                            </div>
                            <span className="text-lg font-semibold text-gray-900">
                                {currentRestaurant.name}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Welcome Section */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Personel Girişi
                    </h1>
                    <p className="text-lg text-gray-600">
                        Personel numaranız ile sisteme giriş yapın
                    </p>
                </div>

                {/* Manager Panel Option */}
                <div className="mb-8">
                    <button
                        onClick={handleManagerPanel}
                        className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                                    <Settings className="w-6 h-6" />
                                </div>
                                <div className="text-left">
                                    <h3 className="text-xl font-semibold">Genel Müdür Paneli</h3>
                                    <p className="text-purple-100">Şube yönetimi ve ayarları</p>
                                </div>
                            </div>
                            <ArrowLeft className="w-5 h-5 rotate-180" />
                        </div>
                    </button>
                </div>

                {/* Error Message */}
                {branchLoginError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <div className="flex items-center space-x-2">
                            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                            <p className="text-sm text-red-700">{branchLoginError}</p>
                        </div>
                    </div>
                )}

                {/* Staff Login Form */}
                <div className="max-w-md mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Users className="w-8 h-8 text-white" />
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                Personel Girişi
                            </h2>

                            <div className="flex items-center justify-center space-x-2 text-gray-600">
                                <Building2 className="w-4 h-4" />
                                <span>{currentRestaurant?.name || 'Restaurant AI'}</span>
                            </div>
                        </div>

                        {/* Demo Info */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                            <div className="flex items-start space-x-3">
                                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-white text-xs font-bold">i</span>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-blue-900 mb-1">
                                        Demo Personel Girişi
                                    </h3>
                                    <p className="text-sm text-blue-700 mb-2">
                                        Alanları boş bırakıp <kbd className="bg-blue-200 px-2 py-1 rounded text-xs">Enter</kbd> ile demo giriş yapabilirsiniz.
                                    </p>
                                    <div className="text-xs text-blue-600">
                                        <p><strong>Demo Hesap:</strong> 001 / demo123</p>
                                        <p><strong>Test Hesap:</strong> 100 / test123</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Error Message */}
                        {branchLoginError && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                                <div className="flex items-center space-x-2">
                                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                                    <p className="text-sm text-red-700">{branchLoginError}</p>
                                </div>
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={(e) => {
                            e.preventDefault()
                            handleStaffLogin()
                        }} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Personel Numarası
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={staffNumber}
                                        onChange={(e) => setStaffNumber(e.target.value)}
                                        className="w-full px-4 py-3 pl-12 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                        placeholder="001, 002, 100..."
                                        disabled={isBranchLoginLoading}
                                    />
                                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Şifre
                                </label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-3 pl-12 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                        placeholder="Şifrenizi girin"
                                        disabled={isBranchLoginLoading}
                                    />
                                    <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isBranchLoginLoading}
                                className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                            >
                                {isBranchLoginLoading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Giriş yapılıyor...</span>
                                    </>
                                ) : (
                                    <span>Sisteme Giriş Yap</span>
                                )}
                            </button>
                        </form>

                        {/* Demo Button */}
                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <button
                                onClick={handleStaffLogin}
                                disabled={isBranchLoginLoading}
                                className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 disabled:opacity-50 transition-colors"
                            >
                                Demo Personel Girişi
                            </button>
                        </div>
                    </div>
                </div>

                {/* Help */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-gray-500">
                        Şifrenizi hatırlamıyor musunuz?{' '}
                        <button
                            onClick={handleManagerPanel}
                            className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                            Yöneticinizle iletişime geçin
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default BranchSelection