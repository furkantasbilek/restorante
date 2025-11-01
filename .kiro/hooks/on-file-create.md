# 📁 ON FILE CREATE HOOK

## Tetiklenme Koşulu
Yeni dosya oluşturulduğunda otomatik çalışır.

## Görevler

### 1. Backup Kontrolü
- Eğer aynı isimde dosya varsa `.previous` backup al
- action-log.json'a kaydet

### 2. Dosya Türü Kontrolü
```typescript
if (file.endsWith('.tsx') || file.endsWith('.ts')) {
  // TypeScript dosyası
  - Syntax kontrolü yap
  - Import/export kontrolü
  - Component naming convention kontrolü
}

if (file.includes('Dashboard')) {
  // Dashboard dosyası
  - DashboardLayout kullanıyor mu kontrol et
  - ModuleCard componentleri doğru mu kontrol et
  - Role naming convention uygun mu kontrol et
}
```

### 3. Proje Yapısı Kontrolü
- Dosya doğru klasörde mi?
- Role-based klasör yapısına uygun mu?
- Deprecated klasöründe değil mi?

### 4. Otomatik Güncellemeler
- PROJECT_MVP.md'yi güncelle
- session-memory.md'ye ekle
- action-log.json'a kaydet

## Örnek Çalışma
```
Yeni dosya: src/pages/NewDashboard.tsx

Hook çalışır:
1. ✅ Backup gerekmiyor (yeni dosya)
2. ✅ TypeScript syntax OK
3. ✅ Dashboard naming OK
4. ✅ Doğru klasörde (pages/)
5. ✅ PROJECT_MVP.md güncellendi
6. ✅ Action log'a kaydedildi
```