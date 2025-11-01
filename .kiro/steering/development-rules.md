---
inclusion: always
---

# 🎯 DEVELOPMENT RULES - RESTAURANT AI

## 🔒 KATÎ KURALLAR

### 1. Version Disiplini
```yaml
İZİN VERİLEN:
  - Button.tsx (current)
  - Button.previous.tsx (backup)

YASAK:
  - Button-v2.tsx
  - Button-new.tsx  
  - Button-final.tsx
  - Button-copy.tsx
  - [HER TÜRLÜ VERSİYON EKİ]
```

### 2. Döngü Önleme
```javascript
if (modifyCount >= 3) {
  STOP_AND_ASK_USER({
    message: "Bu dosyayı 3+ kez değiştiriyorum! DÖNGÜYE GİRİYORUM!",
    options: ["Previous'a dön", "Sıfırdan yaz", "Farklı yaklaşım"]
  })
}
```

### 3. Tech Stack Kilidi
```yaml
LOCKED_STACK:
  Frontend: React + TypeScript + Vite + Tailwind
  Backend: Node.js + Express + TypeScript
  Database: Supabase (PostgreSQL)
  
DEĞIŞIKLIK_YASAK: true
ONAY_GEREKLI: İşletme Sahibi seviyesi
```

---

## 📁 DOSYA YÖNETİMİ

### Klasör Yapısı
```
frontend/src/
├── pages/           # Role-based dashboard sayfaları
├── components/      # Reusable componentler
├── stores/          # Zustand state management
└── types/           # TypeScript type definitions

backend/src/
├── routes/          # API endpoints
├── models/          # Database models  
├── middleware/      # Express middleware
└── config/          # Configuration files
```

### Dosya Adlandırma
```yaml
Components: PascalCase (DashboardLayout.tsx)
Pages: PascalCase + Role (GarsonDashboard.tsx)
Utilities: camelCase (formatCurrency.ts)
Constants: UPPER_SNAKE_CASE (API_ENDPOINTS.ts)
```

---

## 🎨 UI/UX KURALLARI

### Design System
```yaml
Colors:
  Primary: Orange (#f97316)
  Success: Green (#10b981)
  Warning: Yellow (#f59e0b)
  Error: Red (#ef4444)
  
Typography:
  Headings: font-bold
  Body: font-normal
  Small: text-sm
  
Spacing:
  Sections: space-y-8
  Cards: p-6
  Buttons: px-4 py-2
```

### Component Patterns
```typescript
// Dashboard Layout Pattern
<DashboardLayout roleName="Garson">
  <div className="space-y-8">
    {/* Welcome Section */}
    {/* Modules Grid */}
    {/* Stats Cards */}
  </div>
</DashboardLayout>

// Module Card Pattern
<ModuleCard
  title="Cost Control"
  description="Maliyet hesaplama ve kârlılık"
  status="coming-soon"
  icon={DollarSign}
/>
```

---

## 🔄 DEVELOPMENT WORKFLOW

### Her Dosya Değişikliği Öncesi
1. ✅ session-memory.md oku
2. ✅ action-log.json kontrol et
3. ✅ Döngüde değilim
4. ✅ Tech stack'e uyuyorum
5. ✅ Etki analizi yaptım

### Her Dosya Değişikliği Sonrası
1. ✅ Backup aldım (.previous)
2. ✅ Log'a kaydettim
3. ✅ Memory güncelledim
4. ✅ Syntax kontrolü yaptım
5. ✅ Rapor verdim

---

## 🚨 HATA YÖNETİMİ

### Syntax Hataları
```javascript
AFTER_EVERY_CHANGE:
  1. getDiagnostics() çalıştır
  2. Hata varsa DURDUR
  3. Hatayı düzelt
  4. Tekrar test et
  5. Sonra devam et
```

### Breaking Changes
```javascript
if (isBreakingChange(oldCode, newCode)) {
  WARN_USER({
    message: "Bu değişiklik diğer dosyaları etkileyebilir!",
    affectedFiles: getAffectedFiles(),
    recommendation: "Önce test et, sonra uygula"
  })
}
```

### 🌐 TUNNEL/NETWORK KORUMA KURALI
```javascript
BEFORE_ANY_CHANGE:
  1. listProcesses() kontrol et
  2. Tunnel'lar çalışıyor mu?
  3. Frontend/Backend servisleri aktif mi?
  4. Değişiklik bunları etkileyecek mi?

AFTER_CHANGE:
  1. Tunnel'ları tekrar kontrol et
  2. Bozulduysa hemen yeniden başlat
  3. Test URL'lerini doğrula
  4. Kullanıcıya bildir

CRITICAL_SERVICES:
  - Frontend tunnel (restaurant-demo-tr.loca.lt)
  - Backend tunnel (restaurant-api-tr.loca.lt)  
  - Local frontend (localhost:5173)
  - Local backend (localhost:5000)
```

---

## 📊 RAPORLAMA

### Her Aksiyon Sonrası
```markdown
✅ [Dosya] güncellendi
🔄 Backup: [Dosya].previous.tsx
📁 Etkilenen: [Liste]
⚠️  Sorun: [Varsa]
```

### Session Bitimi
```markdown
📊 SESSION ÖZETİ
✅ Toplam aksiyon: [sayı]
📁 Oluşturulan: [liste]
🔄 Güncellenen: [liste]
💾 Backup alınan: [liste]
⚠️  Devam eden: [liste]
```

---

## 🎯 KALİTE KONTROL

### Code Review Checklist
- [ ] TypeScript strict mode uyumlu
- [ ] Tailwind CSS kullanılmış
- [ ] Component props doğru tiplenmiş
- [ ] Error handling mevcut
- [ ] Loading states tanımlanmış
- [ ] Responsive design uygulanmış
- [ ] Accessibility standartları

### Performance Checklist
- [ ] Lazy loading uygulanmış
- [ ] Bundle size optimize
- [ ] Image optimization
- [ ] API call optimization
- [ ] Memory leak kontrolü

---

## 🔐 GÜVENLİK KURALLARI

### Frontend Security
```typescript
// API calls
const API_BASE = process.env.VITE_API_URL || 'http://localhost:5000'

// Input validation
const validateInput = (input: string) => {
  return input.trim().length > 0 && input.length < 1000
}

// XSS prevention
const sanitizeHTML = (html: string) => {
  return DOMPurify.sanitize(html)
}
```

### Backend Security
```typescript
// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))

// Input validation
app.use(express.json({ limit: '10mb' }))
app.use(helmet())
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }))
```

---

## 📝 DOKÜMANTASYON KURALLARI

### Code Comments
```typescript
/**
 * Dashboard layout component for role-based interfaces
 * @param roleName - The name of the user role (Garson, Mutfak, etc.)
 * @param children - Child components to render in main area
 */
const DashboardLayout: React.FC<DashboardLayoutProps> = ({ roleName, children }) => {
  // Component implementation
}
```

### README Updates
```markdown
Her yeni özellik için:
- [ ] README.md güncelle
- [ ] PROJECT_MVP.md güncelle
- [ ] CHANGELOG.md'ye ekle
- [ ] API docs güncelle
```

---

**🎯 Bu kurallar Restaurant AI projesinin kalitesini ve tutarlılığını garanti eder. HER ZAMAN UYULACAK!**