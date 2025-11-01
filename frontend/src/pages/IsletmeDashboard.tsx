import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import ModuleCard from '../components/ModuleCard'
import { DollarSign, Palette, Share2, TrendingUp, Users, Target } from 'lucide-react'

const IsletmeDashboard: React.FC = () => {
    return (
        <DashboardLayout title="İşletme Dashboard" showBranchSwitcher={true}>
            <div className="space-y-8">
                {/* Welcome Section */}
                <div className="bg-white rounded-xl p-8 shadow-sm border">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            💼 İşletme Sahibi Dashboard
                        </h1>
                        <p className="text-gray-600 text-lg mb-6">
                            Finansal raporlar, kârlılık analizi ve AI destekli öneriler
                        </p>
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                            <h2 className="text-xl font-semibold text-purple-900 mb-2">
                                Bu alan yakında aktif olacak!
                            </h2>
                            <p className="text-purple-700">
                                İşletme yönetimi modülleri şu anda geliştirme aşamasında. Çok yakında detaylı
                                finansal raporlar, AI analizler ve stratejik önerilere erişebileceksiniz.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modules Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ModuleCard
                        title="Cost Control"
                        description="Detaylı maliyet analizi ve kârlılık raporları"
                        status="active"
                        icon={DollarSign}
                        onClick={() => window.location.href = '/cost-control'}
                    />

                    <ModuleCard
                        title="Restaurant Designer"
                        description="İşletme konsepti ve büyüme stratejileri"
                        status="coming-soon"
                        icon={Palette}
                    />

                    <ModuleCard
                        title="Social Media Support"
                        description="Marka yönetimi ve pazarlama stratejileri"
                        status="coming-soon"
                        icon={Share2}
                    />
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Aylık Ciro</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                                <p className="text-green-600 text-sm">↗ -% geçen aya göre</p>
                            </div>
                            <TrendingUp className="w-8 h-8 text-green-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Net Kâr</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                                <p className="text-blue-600 text-sm">-%  kâr marjı</p>
                            </div>
                            <DollarSign className="w-8 h-8 text-blue-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm">Müşteri Sayısı</p>
                                <p className="text-2xl font-bold text-gray-900">-</p>
                                <p className="text-purple-600 text-sm">Aylık ortalama</p>
                            </div>
                            <Users className="w-8 h-8 text-purple-500" />
                        </div>
                    </div>
                </div>

                {/* AI Insights */}
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="flex items-center mb-4">
                        <Target className="w-6 h-6 text-primary-500 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">AI Önerileri</h3>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-600 text-center">
                            AI destekli öneriler yakında burada görünecek...
                        </p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default IsletmeDashboard