# 🔄 2-VERSİYON SİSTEMİ

> Dosyaların maksimum 2 versiyonunu tut: CURRENT + PREVIOUS

---

## 🎯 SİSTEM PRENSİPLERİ

### Temel Kural
```
HER DOSYA İÇİN:
- ✅ 1 CURRENT versiyon (Button.tsx)
- ✅ 1 PREVIOUS versiyon (Button.previous.tsx)
- ❌ BAŞKA VERSİYON YOK!
```

---

## 📋 YASAKLI VERSİYON ADLARI

```
❌ Button-v2.tsx
❌ Button-v3.tsx
❌ Button-new.tsx
❌ Button-old.tsx
❌ Button-final.tsx
❌ Button-copy.tsx
❌ Button-backup.tsx
❌ Button-working.tsx
❌ Button-test.tsx
❌ ButtonNew.tsx
❌ Button2.tsx
```

**SADECE İZİN VERİLEN:**
```
✅ Button.tsx              (CURRENT)
✅ Button.previous.tsx     (BACKUP)
```

---

## 🔄 GÜNCELLEME AKIŞI

### Senaryo 1: Yeni Dosya

```
1. Button.tsx yok
2. Button.tsx oluştur
3. Backup gerekmiyor (ilk versiyon)

Sonuç:
✅ Button.tsx (current)
```

---

### Senaryo 2: İlk Güncelleme

```
1. Button.tsx var (current)
2. Güncelleme isteniyor
3. ÖNCE backup al:
   Button.tsx → Button.previous.tsx
4. SONRA güncelle:
   Yeni kod → Button.tsx

Sonuç:
✅ Button.tsx (updated current)
✅ Button.previous.tsx (old current)
```

---

### Senaryo 3: İkinci Güncelleme

```
1. Button.tsx var (current)
2. Button.previous.tsx var (old)
3. Güncelleme isteniyor
4. ÖNCE eski backup'ı SİL:
   DELETE Button.previous.tsx
5. SONRA yeni backup al:
   Button.tsx → Button.previous.tsx
6. SONRA güncelle:
   Yeni kod → Button.tsx

Sonuç:
✅ Button.tsx (updated current)
✅ Button.previous.tsx (previous current)
```

---

### Senaryo 4: Geri Alma (Rollback)

```
Kullanıcı: "Önceki versiyona dön"

1. Button.tsx var (current - sorunlu)
2. Button.previous.tsx var (old - çalışıyor)
3. Geri al:
   Button.previous.tsx → Button.tsx
4. Eski current'i sil

Sonuç:
✅ Button.tsx (restored from previous)
❌ Button.previous.tsx (silindi)
```

---

## 🎬 KULLANIM ÖRNEKLERİ

### Örnek 1: İlk Oluşturma

```
Kullanıcı: "LoginButton oluştur"

Kiro:
1. ✅ LoginButton.tsx var mı? → YOK
2. ✅ Oluşturuyorum...
3. [Kod yazılıyor...]
4. ✅ LoginButton.tsx oluşturuldu

Dosya yapısı:
components/
└── LoginButton.tsx  (current)
```

---

### Örnek 2: İlk Güncelleme

```
Kullanıcı: "LoginButton'a loading state ekle"

Kiro:
1. ✅ LoginButton.tsx var
2. ✅ Backup alıyorum:
   LoginButton.tsx → LoginButton.previous.tsx
3. ✅ Güncelliyorum:
   [Loading state ekleniyor...]
4. ✅ Güncelleme tamamlandı

Dosya yapısı:
components/
├── LoginButton.tsx           (updated - loading state var)
└── LoginButton.previous.tsx  (old - loading state yok)
```

---

### Örnek 3: İkinci Güncelleme

```
Kullanıcı: "Hover effect ekle"

Kiro:
1. ✅ LoginButton.tsx var
2. ✅ LoginButton.previous.tsx var (eski backup)
3. ✅ Eski backup siliniyor:
   DELETE LoginButton.previous.tsx
4. ✅ Yeni backup alınıyor:
   LoginButton.tsx → LoginButton.previous.tsx
5. ✅ Güncelliyorum:
   [Hover effect ekleniyor...]
6. ✅ Güncelleme tamamlandı

Dosya yapısı:
components/
├── LoginButton.tsx           (updated - hover effect var)
└── LoginButton.previous.tsx  (old - sadece loading state var)
```

---

### Örnek 4: Sorun Çıktı - Geri Al

```
Kullanıcı: "Önceki versiyona dön, sorun çıktı"

Kiro:
1. ✅ LoginButton.previous.tsx var
2. ✅ Geri alınıyor:
   LoginButton.previous.tsx → LoginButton.txt (geçici)
   DELETE LoginButton.tsx
   LoginButton.txt → LoginButton.tsx
   DELETE LoginButton.previous.tsx
3. ✅ Geri alma tamamlandı

Dosya yapısı:
components/
└── LoginButton.tsx  (restored - hover effect yok)
```

---

## 🚨 DÖNGÜ ÖNLEMİ

### Sorun: Sürekli Güncelleme

```
Kullanıcı: "Button'u düzelt"
[Güncelleme]

Kullanıcı: "Tekrar düzelt"
[Güncelleme]

Kullanıcı: "Yine düzelt"
[Güncelleme]  ← 3. KEZ!

Kiro: "🛑 DUR!
      Button.tsx'i 3 kez güncelledim!
      DÖNGÜYE GİRİYORUM!
      
      Versiyonlar:
      - current: (3. güncelleme)
      - previous: (2. güncelleme)
      
      Seçenekler:
      A) Previous versiyona dön (çalışıyordu)
      B) Sıfırdan yeniden yaz
      C) Farklı yaklaşım dene
      
      Ne yapalım?"
```

---

## 📊 VERSİYON KARŞILAŞTIRMA

### Diff Gösterimi

```
Kullanıcı: "Son değişiklikleri göster"

Kiro:
"📊 LoginButton.tsx değişiklikleri:

Button.previous.tsx → Button.tsx

+ import { Loader2 } from 'lucide-react'
+ const [isLoading, setIsLoading] = useState(false)
  
  return (
    <button
+     disabled={isLoading}
      onClick={handleClick}
    >
+     {isLoading && <Loader2 className="animate-spin" />}
      Login
    </button>
  )
  
Özet:
+ Loading state eklendi
+ Loader icon eklendi
+ Disabled state eklendi
"
```

---

## 🎯 OTOMATİK BACKUP KURALLARI

### KURAL 1: Her Güncelleme Öncesi Backup

```javascript
BEFORE any file modification:
  1. Check if file exists
  2. IF exists:
     - Check if .previous exists
     - IF .previous exists: DELETE it
     - COPY current → .previous
  3. THEN modify current
```

---

### KURAL 2: Kritik Dosyalarda Ekstra Dikkat

```javascript
IF file is critical (package.json, tsconfig.json, etc.):
  1. Take backup
  2. Modify
  3. Validate
  4. IF validation fails:
     - Restore from backup
     - Report error
```

---

### KURAL 3: Kullanıcı Onayı

```javascript
IF modification_count >= 3:
  ASK user:
    "Bu dosyayı 3+ kez değiştiriyorum.
     Devam edelim mi yoksa previous'a dönelim mi?"
```

---

## 📁 DOSYA YAPISI ÖRNEĞİ

### Küçük Proje

```
components/
├── Button.tsx
├── Button.previous.tsx
├── Input.tsx
├── Input.previous.tsx
└── Card.tsx              (henüz güncellenmedi)
```

---

### Büyük Proje

```
components/
├── admin/
│   ├── Dashboard.tsx
│   ├── Dashboard.previous.tsx
│   ├── UserTable.tsx
│   └── UserTable.previous.tsx
├── business/
│   ├── CommitmentForm.tsx
│   ├── CommitmentForm.previous.tsx
│   ├── CouponManager.tsx
│   └── CouponManager.previous.tsx
└── user/
    ├── ReferralTree.tsx
    ├── ReferralTree.previous.tsx
    ├── ShareLogger.tsx
    └── ShareLogger.previous.tsx
```

---

## 🔍 VERSION TRACKING

### version-history.json

```json
{
  "Button.tsx": {
    "current_version": "3",
    "modifications": [
      {
        "version": 1,
        "date": "2025-01-15T10:00:00Z",
        "changes": "Initial creation"
      },
      {
        "version": 2,
        "date": "2025-01-15T11:30:00Z",
        "changes": "Added loading state"
      },
      {
        "version": 3,
        "date": "2025-01-15T14:20:00Z",
        "changes": "Added hover effect"
      }
    ],
    "rollback_available": true,
    "previous_version": "2"
  }
}
```

---

## ⚡ HIZLI KOMUTLAR

```
"Kiro, backup al"
→ Mevcut dosyanın backup'ını al

"Kiro, previous'a dön"
→ Önceki versiyona geri dön

"Kiro, versiyonları göster"
→ Current ve previous arasındaki farkları göster

"Kiro, backup temizle"
→ .previous dosyasını sil
```

---

## 🎯 BEST PRACTICES

1. **Her güncelleme öncesi backup** - Otomatik al
2. **Maksimum 2 versiyon** - Current + Previous
3. **Döngü kontrolü** - 3+ güncelleme = uyarı
4. **Version history tut** - JSON'da kaydet
5. **Kullanıcıya sor** - Kritik değişikliklerde
6. **Rollback kolaylığı** - Tek komutla geri al
7. **Diff göster** - Değişiklikleri açık göster

---

**🔄 2-Versiyon sistemi ile güvenli ve kontrollü geliştirme!**
