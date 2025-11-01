# 🍽️ Restaurant AI - Akıllı Restoran Yönetim Sistemi

Restoran operasyonlarının tamamını yapay zeka destekli tek bir sistemde yöneten SaaS ürün.

## 🎯 ÖZELLİKLER

### 👥 5 Farklı Kullanıcı Rolü
- **🍽️ Garson** - Masa ve sipariş yönetimi
- **👨‍🍳 Mutfak/Müdür** - Sipariş takibi ve operasyon
- **💼 İşletme Sahibi** - Finansal raporlar ve AI analizler  
- **📊 Muhasebe** - Fatura ve maliyet yönetimi
- **📦 Stok Yöneticisi** - Stok ve reçete kontrolü

### 🚀 Ana Modüller
1. **Cost Control** - Maliyet hesaplama ve kâr-zarar analizi
2. **Restaurant Designer** - İşletme konsepti ve menü önerileri
3. **Social Media Support** - Görsel düzenleme ve paylaşım planı
4. **Operasyonel Sistemler** - Masa, sipariş, real-time takip
5. **Görsel AI** - Ürün tanıma ve reçete uygunluk kontrolü

## 🛠️ TEKNİK STACK

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: Supabase (PostgreSQL)
- **State Management**: Zustand
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 📦 KURULUM

### Gereksinimler
- Node.js 18+
- npm veya yarn
- Supabase hesabı

### 1. Projeyi İndir
\`\`\`bash
git clone <repo-url>
cd restaurant-ai
\`\`\`

### 2. Backend Kurulumu
\`\`\`bash
cd backend
npm install
\`\`\`

### 3. Frontend Kurulumu  
\`\`\`bash
cd frontend
npm install
\`\`\`

### 4. Environment Variables
Backend klasöründe \`.env\` dosyası oluştur:
\`\`\`env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
PORT=5000
\`\`\`

## 🚀 ÇALIŞTIRMA

### Development Mode

**Backend (Terminal 1):**
\`\`\`bash
cd backend
npm run dev
# Server: http://localhost:5000
\`\`\`

**Frontend (Terminal 2):**
\`\`\`bash
cd frontend  
npm run dev
# App: http://localhost:5173
\`\`\`

### Production Build
\`\`\`bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview
\`\`\`

## 📁 PROJE YAPISI

\`\`\`
restaurant-ai/
├── PROJECT_MVP.md          # Proje durumu ve yapılacaklar
├── README.md              # Bu dosya
├── .kiro/                 # KIRO sistem dosyaları
├── frontend/              # React uygulaması
│   ├── src/
│   │   ├── pages/         # Dashboard sayfaları
│   │   ├── components/    # Reusable componentler
│   │   └── App.tsx        # Ana router
│   └── package.json
└── backend/               # Express API
    ├── src/
    │   ├── config/        # Supabase config
    │   └── server.ts      # Ana server
    └── package.json
\`\`\`

## 🎯 DEVELOPMENT ROADMAP

### ✅ Faz 1 - MVP Görsel Prototip (Mevcut)
- Ana giriş sayfası
- 5 role dashboard template
- Temel routing yapısı

### 🚧 Faz 2 - Cost Control (Sıradaki)
- Fatura yükleme sistemi
- Maliyet hesaplama
- Kâr-zarar dashboard

### 📋 Faz 3+ - Diğer Modüller
- Restaurant Designer
- Social Media Support  
- Operasyonel Sistemler
- Görsel AI

## 🤝 KATKI

1. Fork the project
2. Create feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit changes (\`git commit -m 'Add amazing feature'\`)
4. Push to branch (\`git push origin feature/amazing-feature\`)
5. Open Pull Request

## 📄 LİSANS

Bu proje MIT lisansı altında lisanslanmıştır.

## 📞 İLETİŞİM

Proje Sahibi - Restaurant AI Team

---

**🚀 Restaurant AI ile restoranınızı geleceğe taşıyın!**