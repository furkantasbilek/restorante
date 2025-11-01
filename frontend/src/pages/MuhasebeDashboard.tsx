import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import ModuleCard from '../components/ModuleCard'
import { DollarSign, Palette, Share2, FileText, CreditCard, Receipt } from 'lucide-react'

const MuhasebeDashboard: React.FC = () => {
    return (
        <DashboardLayout title="Muhasebe Dashboard" showBranchSwitcher={true}>
            <div className="space-y-8">
                {/* Welcome Section */}
                <div className="bg-white rounded-xl p-8 shadow-sm border">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            📊 Muhasebe Dashboard
                        </h1>
                        <p className="text-gray-600 text-lg mb-6">
                            Fatura yönetimi, maliyet takibi ve tedarik ödemeleri
                        </p>
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-orange-900 mb-2">
                                Bu alan yakında aktif olacak!
                            </h2>
                            <p className="text-orange-700">
                                Muhasebe modülleri şu anda geliştirme aşamasında. Çok yakında fatura yönetimi,
                                maliyet takibi ve finansal raporlara erişebileceksiniz.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modules Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ModuleCard
                        title="Cost Control"
                        description="Detaylı maliyet analizi ve bütçe takibi"
                        status="active"
                        icon={DollarSign}
                        onClick={() => window.location.href = '/cost-control'}
                    />

                    <ModuleCard
                        title="Restaurant Designer"
                        description="Yatırım planlaması ve maliyet optimizasyonu"
                        status="coming-soon"
                        icon={Palette}
                    />

                    <ModuleCard
                        title="Social Media Support"
                        description="Pazarlama bütçesi ve ROI takibi"
                        status="coming-soon"
                        icon={Share2}
                    />
                </div>

                {/* Financial Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Bekleyen Fatura</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <FileText className="w-8 h-8 text-red-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Ödenen Fatura</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <Receipt className="w-8 h-8 text-green-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Aylık Gider</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <CreditCard className="w-8 h-8 text-orange-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Kasa Durumu</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                            </div>
                            <DollarSign className="w-8 h-8 text-blue-500" />
                        </div>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Son İşlemler
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <p className="text-gray-600">
                            İşlem geçmişi yakında burada görünecek...
                        </p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default MuhasebeDashboard