import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, User, Key, Loader2, AlertCircle, Building2 } from 'lucide-react'
import { useStaffStore } from '../stores/staffStore'
import { useAuthStore } from '../stores/authStore'

const StaffLogin: React.FC = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const branchId = searchParams.get('branchId')
    const branchName = searchParams.get('branchName')

    const { currentBranch } = useAuthStore()
    const {
        loginStaff,
        isStaffLoginLoading,
        staffLoginError,
        setStaffLoginError
    } = useStaffStore()

    const [formData, setFormData] = useState({
        staffNumber: '',
        password: ''
    })

    // Redirect if no branch context
    useEffect(() => {
        if (!branchId && !currentBranch) {
            navigate('/branch-selection')
        }
    }, [branchId, currentBranch, navigate])

    // Demo shortcut: Boş enter ile demo giriş
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === 'Enter' && !formData.staffNumber && !formData.password) {
                handleDemoLogin()
            }
        }

        document.addEventListener('keydown', handleKeyPress)
        return () => document.removeEventListener('keydown', handleKeyPress)
    }, [formData])

    const getCurrentBranchId = () => branchId || currentBranch?.id || 'branch-1'
    const getCurrentBranchName = () => branchName || currentBranch?.name || 'Demo Şube'

    const handleDemoLogin = async () => {
        setStaffLoginError(null)

        try {
            const result = await loginStaff(getCurrentBranchId()) // Boş parametreler = demo

            if (result.success) {
                // Get staff data from result - demo login response structure
                const staffData = currentStaff
                const roles = staffRoles?.map((r: any) => r.role) || []

                const params = new URLSearchParams({
                    staffName: staffData?.fullName || 'Demo Personel',
                    branchName: getCurrentBranchName(),
                    roles: roles.join(',')
                })

                navigate(`/role-selection?${params.toString()}`)
            } else {
                setStaffLoginError(result.error || 'Demo girişi başarısız')
            }
        } catch (error) {
            setStaffLoginError('Bağlantı hatası')
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Demo shortcut kontrolü
        if (!formData.staffNumber && !formData.password) {
            return handleDemoLogin()
        }

        if (!formData.staffNumber.trim() || !formData.password.trim()) {
            setStaffLoginError('Personel numarası ve şifre gerekli')
            return
        }

        setStaffLoginError(null)

        try {
            const result = await loginStaff(
                getCurrentBranchId(),
                formData.staffNumber,
                formData.password
            )

            if (result.success) {
                // Get staff data from result
                const staffData = currentStaff
                const roles = staffRoles?.map((r: any) => r.role) || []

                const params = new URLSearchParams({
                    staffName: staffData?.fullName || formData.staffNumber,
                    branchName: getCurrentBranchName(),
                    roles: roles.join(',')
                })

                navigate(`/role-selection?${params.toString()}`)
            } else {
                setStaffLoginError(result.error || 'Giriş başarısız')
            }
        } catch (error) {
            setStaffLoginError('Bağlantı hatası')
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        // Clear error when user starts typing
        if (staffLoginError) {
            setStaffLoginError(null)
        }
    }

    const handleBack = () => {
        navigate('/branch-selection')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Back Button */}
                <button
                    onClick={handleBack}
                    className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Şube Seçimine Dön</span>
                </button>

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <User className="w-8 h-8 text-white" />
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Personel Girişi
                        </h1>

                        <div className="flex items-center justify-center space-x-2 text-gray-600">
                            <Building2 className="w-4 h-4" />
                            <span>{getCurrentBranchName()}</span>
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
                                    Alanları boş bırakıp <kbd className="bg-blue-200 px-2 py-1 rounded text-xs">Enter</kbd> ile demo personel girişi yapabilirsiniz.
                                </p>
                                <div className="text-xs text-blue-600">
                                    <p><strong>Demo Hesaplar:</strong></p>
                                    <p>• 001 / demo123 (Garson + Mutfak)</p>
                                    <p>• 002 / demo123 (Muhasebe)</p>
                                    <p>• 999 / manager123 (Genel Müdür)</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Error Message */}
                    {staffLoginError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <div className="flex items-center space-x-2">
                                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                                <p className="text-sm text-red-700">{staffLoginError}</p>
                            </div>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Personel Numarası
                            </label>
                            <input
                                type="text"
                                name="staffNumber"
                                value={formData.staffNumber}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors font-mono text-center text-lg tracking-wider"
                                placeholder="001"
                                disabled={isStaffLoginLoading}
                                maxLength={10}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Şifre
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                    placeholder="Şifrenizi girin"
                                    disabled={isStaffLoginLoading}
                                />
                                <Key className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isStaffLoginLoading}
                            className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                        >
                            {isStaffLoginLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Giriş yapılıyor...</span>
                                </>
                            ) : (
                                <span>Giriş Yap</span>
                            )}
                        </button>
                    </form>

                    {/* Demo Buttons */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-sm text-gray-600 text-center mb-4">
                            Hızlı demo erişimi:
                        </p>

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={handleDemoLogin}
                                disabled={isStaffLoginLoading}
                                className="bg-gray-100 text-gray-700 py-2 px-3 rounded-lg font-medium hover:bg-gray-200 disabled:opacity-50 transition-colors text-sm"
                            >
                                Demo Personel
                            </button>

                            <button
                                onClick={() => {
                                    setFormData({ staffNumber: '999', password: 'manager123' })
                                }}
                                disabled={isStaffLoginLoading}
                                className="bg-purple-100 text-purple-700 py-2 px-3 rounded-lg font-medium hover:bg-purple-200 disabled:opacity-50 transition-colors text-sm"
                            >
                                Genel Müdür
                            </button>
                        </div>
                    </div>

                    {/* Help */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Personel numaranızı hatırlamıyor musunuz?{' '}
                            <button
                                onClick={() => navigate('/manager-panel')}
                                className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Genel müdürle iletişime geçin
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StaffLogin