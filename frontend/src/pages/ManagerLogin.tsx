import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Shield, User, Key, Loader2, AlertCircle } from 'lucide-react'

const ManagerLogin: React.FC = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const branchId = searchParams.get('branchId')
    const branchName = searchParams.get('branchName')

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Demo shortcut: Boş değerler için otomatik demo giriş
        if (!formData.username && !formData.password) {
            setFormData({ username: 'manager', password: 'manager123' })
            handleLogin('manager', 'manager123')
            return
        }

        if (!formData.username.trim() || !formData.password.trim()) {
            setError('Kullanıcı adı ve şifre gerekli')
            return
        }

        handleLogin(formData.username, formData.password)
    }

    const handleLogin = async (username: string, password: string) => {
        setError(null)
        setIsLoading(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Demo credentials check
        if (username === 'manager' && password === 'manager123') {
            setIsLoading(false)
            navigate(`/manager-panel?branchId=${branchId}&branchName=${encodeURIComponent(branchName || 'Demo Şube')}`)
        } else {
            setIsLoading(false)
            setError('Geçersiz kullanıcı adı veya şifre')
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        if (error) {
            setError(null)
        }
    }

    const handleBack = () => {
        navigate('/branch-selection')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Back Button */}
                <button
                    onClick={handleBack}
                    className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Şube Seçimine Dön</span>
                </button>

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Shield className="w-8 h-8 text-white" />
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Genel Müdür Girişi
                        </h1>

                        <p className="text-gray-600">
                            {branchName || 'Demo Şube'} - Yönetici Paneli
                        </p>
                    </div>

                    {/* Demo Info */}
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                        <div className="flex items-start space-x-3">
                            <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-xs font-bold">i</span>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-purple-900 mb-1">
                                    Demo Genel Müdür Girişi
                                </h3>
                                <p className="text-sm text-purple-700 mb-2">
                                    Alanları boş bırakıp <kbd className="bg-purple-200 px-2 py-1 rounded text-xs">Enter</kbd> ile demo giriş yapabilirsiniz.
                                </p>
                                <div className="text-xs text-purple-600">
                                    <p><strong>Demo Hesap:</strong> manager / manager123</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <div className="flex items-center space-x-2">
                                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Kullanıcı Adı
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 pl-12 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                                    placeholder="Kullanıcı adınız"
                                    disabled={isLoading}
                                />
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            </div>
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
                                    className="w-full px-4 py-3 pl-12 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                                    placeholder="Şifrenizi girin"
                                    disabled={isLoading}
                                />
                                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-purple-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Giriş yapılıyor...</span>
                                </>
                            ) : (
                                <span>Yönetici Paneline Giriş</span>
                            )}
                        </button>
                    </form>

                    {/* Demo Button */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                            onClick={() => handleLogin('manager', 'manager123')}
                            disabled={isLoading}
                            className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 disabled:opacity-50 transition-colors"
                        >
                            Demo Genel Müdür Girişi
                        </button>
                    </div>

                    {/* Help */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Şifrenizi hatırlamıyor musunuz?{' '}
                            <button
                                onClick={() => navigate('/restaurant-login')}
                                className="text-purple-600 hover:text-purple-700 font-medium"
                            >
                                Sistem yöneticisi ile iletişime geçin
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ManagerLogin