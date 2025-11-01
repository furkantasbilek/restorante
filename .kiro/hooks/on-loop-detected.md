# 🔄 ON LOOP DETECTED HOOK

## Tetiklenme Koşulu
Aynı dosya 3+ kez değiştirildiğinde otomatik çalışır.

## Görevler

### 1. Acil Durdurma
```javascript
IMMEDIATE_STOP()
SHOW_WARNING({
  title: "🛑 DÖNGÜ TESPİT EDİLDİ!",
  file: fileName,
  modifyCount: count,
  message: "Bu dosyayı çok fazla değiştiriyorum!"
})
```

### 2. Durum Analizi
```javascript
const analysis = {
  fileName: "Button.tsx",
  modifyCount: 4,
  timeSpan: "5 dakika",
  changes: [
    "Added loading state",
    "Fixed hover effect", 
    "Updated props",
    "Fixed TypeScript errors"
  ],
  currentStatus: "Broken",
  previousStatus: "Working"
}
```

### 3. Kullanıcı Seçenekleri
```javascript
PRESENT_OPTIONS({
  A: {
    title: "Previous versiyona dön",
    action: "ROLLBACK_TO_PREVIOUS",
    description: "Son çalışan versiyona geri dön"
  },
  B: {
    title: "Sıfırdan yeniden yaz",
    action: "REWRITE_FROM_SCRATCH", 
    description: "Dosyayı tamamen yeniden oluştur"
  },
  C: {
    title: "Farklı yaklaşım dene",
    action: "TRY_DIFFERENT_APPROACH",
    description: "Başka bir yöntemle çöz"
  },
  D: {
    title: "Manuel müdahale",
    action: "MANUAL_INTERVENTION",
    description: "Kullanıcı kendisi düzeltsin"
  }
})
```

### 4. Otomatik Raporlama
```javascript
GENERATE_LOOP_REPORT({
  timestamp: new Date(),
  fileName: fileName,
  attempts: modifyHistory,
  rootCause: analyzeRootCause(),
  recommendation: getRecommendation(),
  preventionTips: getPreventionTips()
})
```

### 5. Öğrenme Mekanizması
```javascript
LEARN_FROM_LOOP({
  pattern: identifyPattern(modifyHistory),
  commonMistakes: extractMistakes(),
  betterApproach: suggestBetterApproach(),
  addToKnowledgeBase: true
})
```

## Örnek Çalışma
```
Button.tsx - 4. değişiklik tespit edildi

Hook çalışır:
1. 🛑 Acil durdurma
2. 📊 Analiz: 5 dakikada 4 değişiklik
3. 📋 Seçenekler sunuldu
4. 👤 Kullanıcı "A" seçti (rollback)
5. ✅ Previous versiyona döndü
6. 📝 Loop raporu oluşturuldu
7. 🧠 Pattern öğrenildi
```