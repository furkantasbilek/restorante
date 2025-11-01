# ✏️ ON FILE MODIFY HOOK

## Tetiklenme Koşulu
Mevcut dosya değiştirildiğinde otomatik çalışır.

## Görevler

### 1. Döngü Kontrolü
```javascript
const modifyCount = getModifyCount(fileName)

if (modifyCount >= 3) {
  STOP_AND_ASK_USER({
    message: `${fileName} dosyasını ${modifyCount} kez değiştirdim!`,
    options: [
      'Previous versiyona dön',
      'Sıfırdan yeniden yaz', 
      'Farklı yaklaşım dene'
    ]
  })
}
```

### 2. Otomatik Backup
```javascript
BEFORE_MODIFY:
1. Check if .previous exists
2. If exists: DELETE old .previous
3. COPY current → .previous
4. THEN modify current
```

### 3. Syntax Kontrolü
- TypeScript hataları var mı?
- Import/export doğru mu?
- Component props uyumlu mu?

### 4. Breaking Change Kontrolü
```javascript
if (isBreakingChange(oldContent, newContent)) {
  WARN_USER({
    message: "Bu değişiklik diğer dosyaları etkileyebilir!",
    affectedFiles: getAffectedFiles(fileName)
  })
}
```

### 5. Otomatik Test
- getDiagnostics çalıştır
- Hata varsa kullanıcıya bildir
- Gerekirse rollback öner

## Örnek Çalışma
```
Dosya değişikliği: Button.tsx (2. kez)

Hook çalışır:
1. ✅ Döngü kontrolü OK (2 < 3)
2. ✅ Backup alındı: Button.previous.tsx
3. ✅ Syntax kontrolü OK
4. ⚠️  Breaking change tespit edildi
5. 📋 Etkilenen dosyalar: App.tsx, LoginForm.tsx
6. ✅ Action log güncellendi
```