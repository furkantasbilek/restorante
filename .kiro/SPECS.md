# 📋 RESTAURANT AI - AGENT SPECS

## 🎯 PROJE TANIMI

### Genel Bakış
Restaurant AI, restoran operasyonlarının tamamını yapay zeka destekli tek bir sistemde yöneten SaaS ürünüdür.

### Hedef Kullanıcılar
1. **🍽️ Garson** - Masa/sipariş yönetimi
2. **👨‍🍳 Mutfak/Müdür** - Operasyon yönetimi  
3. **💼 İşletme Sahibi** - Stratejik kararlar
4. **📊 Muhasebe** - Finansal yönetim
5. **📦 Stok Yöneticisi** - Envanter yönetimi

---

## 🏗️ TEKNİK MİMARİ

### Frontend Stack
```yaml
Framework: React 18 + TypeScript
Build Tool: Vite
Styling: Tailwind CSS
State Management: Zustand
Routing: React Router DOM
Icons: Lucide React
```

### Backend Stack  
```yaml
Runtime: Node.js
Framework: Express + TypeScript
Database: Supabase (PostgreSQL)
Authentication: Supabase Auth
File Storage: Supabase Storage
```

### Proje Yapısı
```
restaurant-ai/
├── .kiro/                 # KIRO sistem dosyaları
├── frontend/              # React uygulaması
│   ├── src/
│   │   ├── pages/         # Role-based dashboard sayfaları
│   │   ├── components/    # Reusable componentler
│   │   └── stores/        # Zustand state stores
├── backend/               # Express API
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── models/        # Database models
│   │   ├── middleware/    # Express middleware
│   │   └── config/        # Configuration files
└── shared/                # Shared types ve utilities
```

---

## 📋 MODÜL SPESİFİKASYONLARI

### 1. Cost Control (Öncelik 1)
```yaml
Amaç: Maliyet hesaplama ve kârlılık analizi
Özellikler:
  - Fatura yükleme ve OCR
  - Ürün/malzeme kayıt sistemi
  - Reçete tanımlama ve maliyet hesaplama
  - Kâr-zarar dashboard
  - Otomatik maliyet uyarıları
Kullanıcılar: Tüm roller (farklı yetkilerle)
```

### 2. Restaurant Designer (Öncelik 2)
```yaml
Amaç: İşletme konsepti ve operasyon optimizasyonu
Özellikler:
  - İşletme sihirbazı (konsept belirleme)
  - Menü önerileri ve fiyatlandırma
  - Ekipman ve dekor önerileri
  - Masa düzeni optimizasyonu
  - Maliyet-fayda analizi
Kullanıcılar: İşletme Sahibi, Mutfak/Müdür
```

### 3. Social Media Support (Öncelik 3)
```yaml
Amaç: Sosyal medya yönetimi ve pazarlama
Özellikler:
  - Yemek fotoğrafı düzenleme
  - AI destekli caption oluşturma
  - Paylaşım takvimi
  - Hashtag önerileri
  - Engagement analizi
Kullanıcılar: İşletme Sahibi, Mutfak/Müdür
```

### 4. Operasyonel Sistemler (Öncelik 4)
```yaml
Amaç: Günlük operasyon yönetimi
Özellikler:
  - Masa yönetimi
  - Sipariş alma sistemi
  - Real-time mutfak takibi
  - Garson performans takibi
  - Müşteri memnuniyet ölçümü
Kullanıcılar: Garson, Mutfak/Müdür
```

### 5. Görsel AI (Öncelik 5)
```yaml
Amaç: Görsel tanıma ve kalite kontrolü
Özellikler:
  - Ürün tanıma sistemi
  - Reçete uygunluk kontrolü
  - Zai fotoğraf analizi
  - Sunum kalite değerlendirmesi
  - Otomatik stok sayımı
Kullanıcılar: Mutfak/Müdür, Stok Yöneticisi
```

---

## 🔐 GÜVENLİK VE YETKİLENDİRME

### Role-Based Access Control (RBAC)
```yaml
Garson:
  - Kendi siparişlerini görme
  - Masa durumu güncelleme
  - Tip kayıtları
  
Mutfak/Müdür:
  - Tüm siparişleri görme
  - Stok uyarıları
  - Performans raporları
  
İşletme Sahibi:
  - Tüm verilere erişim
  - Finansal raporlar
  - AI önerileri
  
Muhasebe:
  - Finansal veriler
  - Fatura yönetimi
  - Maliyet raporları
  
Stok Yöneticisi:
  - Stok verileri
  - Tedarikçi bilgileri
  - Zai raporları
```

---

## 📊 VERİTABANI ŞEMASI

### Ana Tablolar
```sql
-- Kullanıcılar ve Roller
users (id, email, role, restaurant_id, created_at)
restaurants (id, name, address, settings, created_at)

-- Cost Control
invoices (id, restaurant_id, supplier, amount, date, items)
products (id, restaurant_id, name, category, unit_price, stock)
recipes (id, restaurant_id, name, ingredients, cost, selling_price)

-- Operasyonel
tables (id, restaurant_id, number, capacity, status)
orders (id, restaurant_id, table_id, waiter_id, items, total, status)
order_items (id, order_id, product_id, quantity, price)

-- Stok Yönetimi
inventory (id, restaurant_id, product_id, quantity, min_level, max_level)
stock_movements (id, restaurant_id, product_id, type, quantity, date)
```

---

## 🚀 DEVELOPMENT ROADMAP

### Faz 1: MVP Görsel Prototip ✅
- [x] Proje yapısı kurulumu
- [x] 5 role dashboard template
- [x] Temel routing ve navigation
- [x] UI component library

### Faz 2: Cost Control (Mevcut)
- [ ] Supabase database schema
- [ ] Authentication sistemi
- [ ] Fatura yükleme API
- [ ] Ürün kayıt formu
- [ ] Reçete tanımlama
- [ ] Maliyet hesaplama algoritması

### Faz 3: Restaurant Designer
- [ ] İşletme sihirbazı UI
- [ ] Menü önerileri API
- [ ] Ekipman veritabanı
- [ ] Maliyet-fayda hesaplayıcı

### Faz 4: Operasyonel Sistemler
- [ ] Masa yönetimi
- [ ] Sipariş alma sistemi
- [ ] Real-time WebSocket bağlantısı
- [ ] Mutfak display sistemi

### Faz 5: Social Media Support
- [ ] Görsel düzenleme araçları
- [ ] AI caption generator
- [ ] Paylaşım takvimi
- [ ] Analytics dashboard

### Faz 6: Görsel AI
- [ ] Computer vision modeli
- [ ] Ürün tanıma API
- [ ] Kalite değerlendirme
- [ ] Otomatik raporlama

---

## 🎯 BAŞARI KRİTERLERİ

### Teknik Kriterler
- [ ] Tüm sayfalar 2 saniyede yükleniyor
- [ ] Mobile responsive tasarım
- [ ] %99.9 uptime
- [ ] GDPR uyumlu veri işleme
- [ ] Real-time data synchronization

### İş Kriterleri
- [ ] 5 farklı role sorunsuz giriş
- [ ] Cost Control modülü çalışıyor
- [ ] Temel raporlar oluşturuluyor
- [ ] Kullanıcı dostu arayüz
- [ ] Hızlı öğrenme eğrisi

---

## 🔧 DEVELOPMENT KURALLARI

### Code Standards
```yaml
TypeScript: Strict mode aktif
ESLint: Airbnb config
Prettier: Otomatik formatting
Commit: Conventional commits
Testing: Jest + React Testing Library
```

### File Naming
```yaml
Components: PascalCase (Button.tsx)
Pages: PascalCase (GarsonDashboard.tsx)
Utilities: camelCase (formatCurrency.ts)
Constants: UPPER_SNAKE_CASE (API_ENDPOINTS.ts)
```

### Folder Structure
```yaml
Role-based: Her role kendi klasöründe
Modular: Her modül ayrı klasör
Shared: Ortak kullanılan kodlar shared/
Types: TypeScript tipleri types/
```

---

## 📝 DOKÜMANTASYON

### Gerekli Dokümanlar
- [ ] API Documentation (OpenAPI/Swagger)
- [ ] Component Storybook
- [ ] Database Schema Documentation
- [ ] Deployment Guide
- [ ] User Manual (her role için)

### Sürekli Güncellenen
- [x] PROJECT_MVP.md (proje durumu)
- [x] README.md (kurulum talimatları)
- [ ] CHANGELOG.md (versiyon notları)
- [ ] CONTRIBUTING.md (katkı rehberi)

---

**🎯 Bu specs dokümanı projenin kuzey yıldızıdır. Tüm development kararları bu dokümana göre alınmalıdır.**