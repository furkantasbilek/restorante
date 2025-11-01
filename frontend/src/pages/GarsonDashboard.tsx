import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import ModuleCard from '../components/ModuleCard'
import { DollarSign, Palette, Share2, Clock } from 'lucide-react'

const GarsonDashboard: React.FC = () => {
    return (
        <DashboardLayout title="Garson Dashboard" showBranchSwitcher={true}>
            <div className="space-y-8">
                {/* Welcome Section */}
                <div className="bg-white rounded-xl p-8 shadow-sm border">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            🍽️ Garson Dashboard
                        </h1>
                        <p className="text-gray-600 text-lg mb-6">
                            Masa ve sipariş yönetimi, tip takibi
                        </p>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-blue-900 mb-2">
                                Bu alan yakında aktif olacak!
                            </h2>
                            <p className="text-blue-700">
                                Garson modülleri şu anda geliştirme aşamasında. Çok yakında masa yönetimi,
                                sipariş alma ve tip takibi özelliklerine erişebileceksiniz.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modules Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ModuleCard
                        title="Cost Control"
                        description="Sipariş maliyetleri ve kârlılık takibi"
                        status="active"
                        icon={DollarSign}
                        onClick={() => window.location.href = '/cost-control'}
                    />

                    <ModuleCard
                        title="Restaurant Designer"
                        description="Masa düzeni ve servis optimizasyonu"
                        status="coming-soon"
                        icon={Palette}
                    />

                    <ModuleCard
                        title="Social Media Support"
                        description="Müşteri deneyimi paylaşımları"
                        status="coming-soon"
                        icon={Share2}
                    />
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Aktif Masalar</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <Clock className="w-8 h-8 text-blue-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Günlük Sipariş</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <DollarSign className="w-8 h-8 text-green-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Toplam Tip</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <DollarSign className="w-8 h-8 text-purple-500" />
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default GarsonDashboard