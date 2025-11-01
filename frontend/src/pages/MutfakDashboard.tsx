import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import ModuleCard from '../components/ModuleCard'
import { DollarSign, Palette, Share2, ChefHat, Clock, AlertTriangle } from 'lucide-react'

const MutfakDashboard: React.FC = () => {
    return (
        <DashboardLayout title="Mutfak Dashboard" showBranchSwitcher={true}>
            <div className="space-y-8">
                {/* Welcome Section */}
                <div className="bg-white rounded-xl p-8 shadow-sm border">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            👨‍🍳 Mutfak/Müdür Dashboard
                        </h1>
                        <p className="text-gray-600 text-lg mb-6">
                            Sipariş takibi, stok uyarıları ve performans yönetimi
                        </p>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-green-900 mb-2">
                                Bu alan yakında aktif olacak!
                            </h2>
                            <p className="text-green-700">
                                Mutfak yönetimi modülleri şu anda geliştirme aşamasında. Çok yakında sipariş takibi,
                                stok uyarıları ve performans raporlarına erişebileceksiniz.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modules Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ModuleCard
                        title="Cost Control"
                        description="Malzeme maliyetleri ve reçete kârlılığı"
                        status="active"
                        icon={DollarSign}
                        onClick={() => window.location.href = '/cost-control'}
                    />

                    <ModuleCard
                        title="Restaurant Designer"
                        description="Mutfak düzeni ve iş akışı optimizasyonu"
                        status="coming-soon"
                        icon={Palette}
                    />

                    <ModuleCard
                        title="Social Media Support"
                        description="Yemek fotoğrafları ve sunum önerileri"
                        status="coming-soon"
                        icon={Share2}
                    />
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Bekleyen Sipariş</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <Clock className="w-8 h-8 text-orange-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Hazırlanan</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <ChefHat className="w-8 h-8 text-green-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Stok Uyarısı</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <AlertTriangle className="w-8 h-8 text-red-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Ortalama Süre</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <Clock className="w-8 h-8 text-blue-500" />
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default MutfakDashboard