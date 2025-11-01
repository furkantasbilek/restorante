import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { useUIStore } from '../stores/uiStore'

const RestaurantLogin: React.FC = () => {
    const navigate = useNavigate()
    const { loginRestaurant } = useAuthStore()
    const {
        isRestaurantLoginLoading,
        restaurantLoginError,
        setRestaurantLoginLoading,
        setRestaurantLoginError
    } = useUIStore()

    const [formData, setFormData] = useState({
        restaurantId: '',
        password: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [fieldErrors, setFieldErrors] = useState<{
        restaurantId?: string
        password?: string
    }>({})

    // Demo shortcut: Boş enter ile demo giriş
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === 'Enter' && !formData.restaurantId && !formData.password) {
                handleDemoLogin()
            }
        }

        document.addEventListener('keydown', handleKeyPress)
        return () => document.removeEventListener('keydown', handleKeyPress)
    }, [formData])

    const validateForm = (): boolean => {
        const errors: typeof fieldErrors = {}

        if (!formData.restaurantId.trim()) {
            errors.restaurantId = 'Restaurant ID gerekli'
        }

        if (!formData.password.trim()) {
            errors.password = 'Şifre gerekli'
        }

        setFieldErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleDemoLogin = async () => {
        setRestaurantLoginError(null)
        setRestaurantLoginLoading(true)

        try {
            const result = await loginRestaurant() // Boş parametreler = demo

            if (result.success) {
                navigate('/branch-selection')
            } else {
                setRestaurantLoginError(result.error || 'Demo girişi başarısız')
            }
        } catch (error) {
            setRestaurantLoginError('Bağlantı hatası')
        } finally {
            setRestaurantLoginLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Demo shortcut kontrolü
        if (!formData.restaurantId && !formData.password) {
            return handleDemoLogin()
        }

        if (!validateForm()) return

        setRestaurantLoginError(null)
        setRestaurantLoginLoading(true)

        try {
            const result = await loginRestaurant(formData.restaurantId, formData.password)

            if (result.success) {
                navigate('/branch-selection')
            } else {
                setRestaurantLoginError(result.error || 'Giriş başarısız')
            }
        } catch (error) {
            setRestaurantLoginError('Bağlantı hatası')
        } finally {
            setRestaurantLoginLoading(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        // Clear field error when user starts typing
        if (fieldErrors[name as keyof typeof fieldErrors]) {
            setFieldErrors(prev => ({ ...prev, [name]: undefined }))
        }

        // Clear general error
        if (restaurantLoginError) {
            setRestaurantLoginError(null)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-orange-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Ana Sayfaya Dön</span>
                </button>

                {/* Login Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <span className="text-white font-bold text-2xl">RA</span>
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Restoran Girişi
                        </h1>

                        <p className="text-gray-600">
                            Restaurant AI sistemine giriş yapın
                        </p>
                    </div>

                    {/* Demo Info */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                        <div className="flex items-start space-x-3">
                            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-xs font-bold">i</span>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-blue-900 mb-1">
                                    Demo Erişimi
                                </h3>
                                <p className="text-sm text-blue-700">
                                    Alanları boş bırakıp <kbd className="bg-blue-200 px-2 py-1 rounded text-xs">Enter</kbd> tuşuna basarak demo hesabına giriş yapabilirsiniz.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Error Message */}
                    {restaurantLoginError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <div className="flex items-center space-x-2">
                                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                                <p className="text-sm text-red-700">{restaurantLoginError}</p>
                            </div>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Restaurant ID
                            </label>
                            <input
                                type="text"
                                name="restaurantId"
                                value={formData.restaurantId}
                                onChange={handleChange}
                                className={`
                  w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors
                  ${fieldErrors.restaurantId ? 'border-red-500' : 'border-gray-300'}
                `}
                                placeholder="Restaurant ID'nizi girin (demo için boş bırakın)"
                                disabled={isRestaurantLoginLoading}
                            />
                            {fieldErrors.restaurantId && (
                                <p className="text-red-500 text-sm mt-1">{fieldErrors.restaurantId}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Şifre
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`
                    w-full px-4 py-3 pr-12 border-2 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors
                    ${fieldErrors.password ? 'border-red-500' : 'border-gray-300'}
                  `}
                                    placeholder="Şifrenizi girin (demo için boş bırakın)"
                                    disabled={isRestaurantLoginLoading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    disabled={isRestaurantLoginLoading}
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {fieldErrors.password && (
                                <p className="text-red-500 text-sm mt-1">{fieldErrors.password}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isRestaurantLoginLoading}
                            className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                        >
                            {isRestaurantLoginLoading ? (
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

                        <button
                            onClick={handleDemoLogin}
                            disabled={isRestaurantLoginLoading}
                            className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 disabled:opacity-50 transition-colors"
                        >
                            Demo Hesabı ile Giriş
                        </button>
                    </div>

                    {/* Help */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Hesabınız yok mu?{' '}
                            <button
                                onClick={() => navigate('/')}
                                className="text-primary-600 hover:text-primary-700 font-medium"
                            >
                                Satış ekibi ile iletişime geçin
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RestaurantLogin