import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import ModuleCard from '../components/ModuleCard'
import { DollarSign, Palette, Share2, Package, AlertTriangle, Truck } from 'lucide-react'

const StokDashboard: React.FC = () => {
    return (
        <DashboardLayout title="Stok Dashboard" showBranchSwitcher={true}>
            <div className="space-y-8">
                {/* Welcome Section */}
                <div className="bg-white rounded-xl p-8 shadow-sm border">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            📦 Stok Yöneticisi Dashboard
                        </h1>
                        <p className="text-gray-600 text-lg mb-6">
                            Otomatik stok takibi, reçete kontrolü ve zai yönetimi
                        </p>
                        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-red-900 mb-2">
                                Bu alan yakında aktif olacak!
                            </h2>
                            <p className="text-red-700">
                                Stok yönetimi modülleri şu anda geliştirme aşamasında. Çok yakında otomatik stok takibi,
                                reçete kontrolü ve zai yönetimi özelliklerine erişebileceksiniz.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modules Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ModuleCard
                        title="Cost Control"
                        description="Stok maliyetleri ve zai takibi"
                        status="active"
                        icon={DollarSign}
                        onClick={() => window.location.href = '/cost-control'}
                    />

                    <ModuleCard
                        title="Restaurant Designer"
                        description="Depo düzeni ve stok optimizasyonu"
                        status="coming-soon"
                        icon={Palette}
                    />

                    <ModuleCard
                        title="Social Media Support"
                        description="Tedarikçi iletişimi ve stok paylaşımları"
                        status="coming-soon"
                        icon={Share2}
                    />
                </div>

                {/* Inventory Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Toplam Ürün</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <Package className="w-8 h-8 text-blue-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Kritik Seviye</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <AlertTriangle className="w-8 h-8 text-red-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Bekleyen Sipariş</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <Truck className="w-8 h-8 text-orange-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Stok Değeri</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <DollarSign className="w-8 h-8 text-green-500" />
                        </div>
                    </div>
                </div>

                {/* Critical Items */}
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="flex items-center mb-4">
                        <AlertTriangle className="w-6 h-6 text-red-500 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">Kritik Stok Seviyeleri</h3>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <p className="text-gray-600">
                            Stok uyarıları yakında burada görünecek...
                        </p>
                    </div>
                </div>

                {/* Recent Movements */}
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Son Stok Hareketleri
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <p className="text-gray-600">
                            Stok hareketleri yakında burada görünecek...
                        </p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default StokDashboard