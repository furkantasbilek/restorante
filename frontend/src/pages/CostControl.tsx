import React, { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import {
    Upload,
    FileText,
    DollarSign,
    Package,
    Calculator,
    Plus,
    Search,
    Filter
} from 'lucide-react'

const CostControl: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'invoices' | 'products' | 'recipes' | 'reports'>('invoices')

    const tabs = [
        { id: 'invoices', label: 'Faturalar', icon: FileText },
        { id: 'products', label: 'Ürünler', icon: Package },
        { id: 'recipes', label: 'Reçeteler', icon: Calculator },
        { id: 'reports', label: 'Raporlar', icon: DollarSign }
    ]

    return (
        <DashboardLayout title="Cost Control" showBranchSwitcher={true} backTo="/garson">
            <div className="space-y-6">
                {/* Header */}
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                💰 Cost Control
                            </h1>
                            <p className="text-gray-600">
                                Maliyet hesaplama, fatura yönetimi ve kârlılık analizi
                            </p>
                        </div>

                        <div className="flex items-center space-x-3">
                            <button className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors">
                                <Plus className="w-4 h-4" />
                                <span>Yeni Ekle</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-xl shadow-sm border">
                    <div className="border-b border-gray-200">
                        <nav className="flex space-x-8 px-6">
                            {tabs.map((tab) => {
                                const IconComponent = tab.icon
                                const isActive = activeTab === tab.id

                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={`
                      flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors
                      ${isActive
                                                ? 'border-primary-500 text-primary-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                            }
                    `}
                                    >
                                        <IconComponent className="w-4 h-4" />
                                        <span>{tab.label}</span>
                                    </button>
                                )
                            })}
                        </nav>
                    </div>

                    {/* Tab Content */}
                    <div className="p-6">
                        {activeTab === 'invoices' && <InvoicesTab />}
                        {activeTab === 'products' && <ProductsTab />}
                        {activeTab === 'recipes' && <RecipesTab />}
                        {activeTab === 'reports' && <ReportsTab />}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

// Faturalar Tab
const InvoicesTab: React.FC = () => {
    return (
        <div className="space-y-6">
            {/* Upload Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Fatura Yükle
                </h3>
                <p className="text-gray-600 mb-4">
                    PDF, JPG veya PNG formatında fatura yükleyebilirsiniz
                </p>
                <button className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors">
                    Dosya Seç
                </button>
            </div>

            {/* Recent Invoices */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Son Faturalar</h3>
                    <div className="flex items-center space-x-3">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Fatura ara..."
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            />
                        </div>
                        <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <Filter className="w-4 h-4" />
                            <span>Filtrele</span>
                        </button>
                    </div>
                </div>

                {/* Empty State */}
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">
                        Henüz fatura yok
                    </h4>
                    <p className="text-gray-600">
                        İlk faturanızı yükleyerek başlayın
                    </p>
                </div>
            </div>
        </div>
    )
}

// Ürünler Tab
const ProductsTab: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Ürün Listesi</h3>
                <button className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600">
                    <Plus className="w-4 h-4" />
                    <span>Yeni Ürün</span>
                </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                    Henüz ürün yok
                </h4>
                <p className="text-gray-600">
                    İlk ürününüzü ekleyerek başlayın
                </p>
            </div>
        </div>
    )
}

// Reçeteler Tab
const RecipesTab: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Reçete Listesi</h3>
                <button className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600">
                    <Plus className="w-4 h-4" />
                    <span>Yeni Reçete</span>
                </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 text-center">
                <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                    Henüz reçete yok
                </h4>
                <p className="text-gray-600">
                    İlk reçetenizi oluşturarak başlayın
                </p>
            </div>
        </div>
    )
}

// Raporlar Tab
const ReportsTab: React.FC = () => {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Maliyet Raporları</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900">Aylık Maliyet</h4>
                        <DollarSign className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">₺0</p>
                    <p className="text-sm text-gray-600">Bu ay</p>
                </div>

                <div className="bg-white border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900">Ortalama Maliyet</h4>
                        <Calculator className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">₺0</p>
                    <p className="text-sm text-gray-600">Günlük ortalama</p>
                </div>

                <div className="bg-white border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900">Kâr Marjı</h4>
                        <DollarSign className="w-5 h-5 text-purple-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">%0</p>
                    <p className="text-sm text-gray-600">Ortalama</p>
                </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 text-center">
                <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                    Henüz rapor yok
                </h4>
                <p className="text-gray-600">
                    Fatura ve ürün ekledikten sonra raporlar burada görünecek
                </p>
            </div>
        </div>
    )
}

export default CostControl