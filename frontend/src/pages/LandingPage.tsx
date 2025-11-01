import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
    DollarSign,
    Palette,
    Share2,
    UtensilsCrossed,
    Eye,
    ArrowRight,
    CheckCircle,
    Star,
    Users,
    TrendingUp,
    Shield,
    Zap
} from 'lucide-react'

const LandingPage: React.FC = () => {
    const navigate = useNavigate()

    const features = [
        {
            icon: DollarSign,
            title: 'Cost Control',
            description: 'Fatura yönetimi, maliyet hesaplama ve kârlılık analizi',
            benefits: ['Otomatik fatura okuma', 'Reçete maliyet hesaplama', 'Kâr-zarar raporları']
        },
        {
            icon: Palette,
            title: 'Restaurant Designer',
            description: 'İşletme konsepti ve operasyon optimizasyonu',
            benefits: ['Menü tasarımı', 'Ekipman önerileri', 'Masa düzeni optimizasyonu']
        },
        {
            icon: Share2,
            title: 'Social Media Support',
            description: 'Sosyal medya yönetimi ve pazarlama',
            benefits: ['AI destekli içerik', 'Otomatik paylaşım', 'Engagement analizi']
        },
        {
            icon: UtensilsCrossed,
            title: 'Operasyonel Sistemler',
            description: 'Günlük operasyon yönetimi',
            benefits: ['Masa yönetimi', 'Sipariş takibi', 'Personel performansı']
        },
        {
            icon: Eye,
            title: 'Görsel AI',
            description: 'Görsel tanıma ve kalite kontrolü',
            benefits: ['Ürün tanıma', 'Kalite değerlendirme', 'Otomatik stok sayımı']
        }
    ]

    const pricingPlans = [
        {
            name: 'Başlangıç',
            price: '₺299',
            period: '/ay',
            description: 'Küçük restoranlar için',
            features: [
                'Cost Control modülü',
                '1 şube',
                '5 kullanıcı',
                'Temel raporlar',
                'Email destek'
            ],
            popular: false
        },
        {
            name: 'Profesyonel',
            price: '₺599',
            period: '/ay',
            description: 'Büyüyen işletmeler için',
            features: [
                'Tüm modüller',
                '3 şube',
                '15 kullanıcı',
                'Gelişmiş raporlar',
                'Öncelikli destek',
                'AI önerileri'
            ],
            popular: true
        },
        {
            name: 'Kurumsal',
            price: '₺999',
            period: '/ay',
            description: 'Zincir restoranlar için',
            features: [
                'Tüm modüller',
                'Sınırsız şube',
                'Sınırsız kullanıcı',
                'Özel raporlar',
                '7/24 destek',
                'Özel entegrasyonlar'
            ],
            popular: false
        }
    ]

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="bg-white shadow-sm border-b sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">RA</span>
                            </div>
                            <span className="text-xl font-bold text-gray-900">Restaurant AI</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => navigate('/restaurant-login')}
                                className="text-gray-600 hover:text-primary-600 font-medium"
                            >
                                Giriş Yap
                            </button>
                            <button
                                onClick={() => navigate('/restaurant-login')}
                                className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                            >
                                Demo İste
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-50 to-orange-100 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">
                            Restaurant AI ile
                            <span className="text-primary-600 block">Restoranınızı Geleceğe Taşıyın</span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            Yapay zeka destekli restoran yönetim sistemi ile maliyetlerinizi kontrol edin,
                            operasyonlarınızı optimize edin ve kârlılığınızı artırın.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => navigate('/restaurant-login')}
                                className="bg-primary-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-600 transition-colors flex items-center justify-center space-x-2"
                            >
                                <span>Ücretsiz Demo</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>

                            <button className="border-2 border-primary-500 text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-50 transition-colors">
                                Fiyatları İncele
                            </button>
                        </div>

                        <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-gray-500">
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <span>14 gün ücretsiz deneme</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <span>Kurulum desteği</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <span>İptal garantisi</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Restaurant AI Nedir? */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">
                            Restaurant AI Nedir?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Restaurant AI, restoran operasyonlarının tamamını yapay zeka destekli
                            tek bir sistemde yöneten kapsamlı bir SaaS çözümüdür.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Kârlılığı Artırın</h3>
                            <p className="text-gray-600">
                                Maliyet analizi ve fiyatlandırma optimizasyonu ile kâr marjınızı %30'a kadar artırın.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Zap className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Operasyonu Hızlandırın</h3>
                            <p className="text-gray-600">
                                Otomatik süreçler ve AI önerileri ile operasyonel verimliliği %50 artırın.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Riskleri Azaltın</h3>
                            <p className="text-gray-600">
                                Stok takibi ve kalite kontrolü ile israfı minimize edin, maliyetleri kontrol altında tutun.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Neler Yapabilirsiniz? */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">
                            Neler Yapabilirsiniz?
                        </h2>
                        <p className="text-xl text-gray-600">
                            5 güçlü modül ile restoranınızın her alanını optimize edin
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => {
                            const IconComponent = feature.icon

                            return (
                                <div key={index} className="bg-white rounded-xl p-8 shadow-sm border hover:shadow-lg transition-shadow">
                                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                                        <IconComponent className="w-6 h-6 text-primary-600" />
                                    </div>

                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                        {feature.title}
                                    </h3>

                                    <p className="text-gray-600 mb-4">
                                        {feature.description}
                                    </p>

                                    <ul className="space-y-2">
                                        {feature.benefits.map((benefit, benefitIndex) => (
                                            <li key={benefitIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Fiyatlandırma */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">
                            Fiyatlandırma
                        </h2>
                        <p className="text-xl text-gray-600">
                            İhtiyacınıza uygun paketi seçin, istediğiniz zaman değiştirin
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`
                  rounded-xl p-8 border-2 transition-all
                  ${plan.popular
                                        ? 'border-primary-500 bg-primary-50 scale-105'
                                        : 'border-gray-200 bg-white hover:border-primary-300'
                                    }
                `}
                            >
                                {plan.popular && (
                                    <div className="bg-primary-500 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                                        En Popüler
                                    </div>
                                )}

                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <p className="text-gray-600 mb-6">{plan.description}</p>

                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                                    <span className="text-gray-600">{plan.period}</span>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-center space-x-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                            <span className="text-gray-600">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => navigate('/restaurant-login')}
                                    className={`
                    w-full py-3 px-4 rounded-lg font-semibold transition-colors
                    ${plan.popular
                                            ? 'bg-primary-500 text-white hover:bg-primary-600'
                                            : 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50'
                                        }
                  `}
                                >
                                    Demo İste
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Restoranınızı Dijital Dönüşüme Hazır mısınız?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                        14 gün ücretsiz deneme ile Restaurant AI'ın gücünü keşfedin.
                        Kurulum ve eğitim desteği dahil.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate('/restaurant-login')}
                            className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Hemen Demo İste
                        </button>

                        <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors">
                            Satış Ekibi ile Görüş
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">RA</span>
                                </div>
                                <span className="text-xl font-bold">Restaurant AI</span>
                            </div>
                            <p className="text-gray-400">
                                Yapay zeka destekli restoran yönetim sistemi
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Ürün</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>Cost Control</li>
                                <li>Restaurant Designer</li>
                                <li>Social Media Support</li>
                                <li>Operasyonel Sistemler</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Destek</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>Dokümantasyon</li>
                                <li>Eğitim Videoları</li>
                                <li>Canlı Destek</li>
                                <li>SSS</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">İletişim</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>info@restaurant-ai.com</li>
                                <li>+90 212 555 0123</li>
                                <li>İstanbul, Türkiye</li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2025 Restaurant AI. Tüm hakları saklıdır.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default LandingPage