# Staff Management System - Implementation Plan

- [x] 1. Database Schema ve Demo Data Setup

  - Supabase'de staff, staff_roles, activity_logs, time_tracking, tasks tablolarını oluştur
  - Demo personel verilerini ekle (3 personel + 1 manager)
  - Test staff credentials ve role assignments
  - _Requirements: 1.1, 6.4_





- [ ] 2. Backend Staff Authentication APIs
  - [ ] 2.1 Staff login endpoint (/api/auth/staff-login)
    - Personel numarası ve şifre doğrulama
    - Yetkili rolleri döndürme
    - Demo giriş desteği (boş enter)

    - _Requirements: 1.1, 1.2, 6.3_
  
  - [ ] 2.2 Role selection endpoint (/api/auth/role-select)
    - Rol yetki kontrolü
    - Session güncelleme

    - Dashboard URL döndürme
    - _Requirements: 2.1, 2.2, 2.4_
  
  - [ ] 2.3 Activity logging endpoints
    - POST /api/activities (eylem kaydetme)
    - GET /api/activities (log listeleme)
    - Real-time activity tracking
    - _Requirements: 4.1, 4.3_

- [ ] 3. Frontend Staff Authentication Pages
  - [ ] 3.1 Staff Login page (/staff-login)
    - Personel numarası + şifre formu
    - Demo giriş shortcut (boş enter)
    - Branch bilgisi gösterimi
    - Loading states ve error handling
    - _Requirements: 1.1, 1.3, 6.3_
  
  - [ ] 3.2 Staff Role Selection page (role-selection güncelle)
    - Yetkili rolleri listeleme
    - Rol seçimi ve dashboard yönlendirme
    - Yetkisiz rol erişim kontrolü
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 4. Staff Store (Zustand) Implementation
  - [ ] 4.1 Staff state management
    - Staff profile ve roles state
    - Activity logging state
    - Time tracking state
    - _Requirements: 1.4, 4.1_
  
  - [ ] 4.2 Staff API integration
    - Login/logout fonksiyonları
    - Role selection fonksiyonları
    - Activity logging fonksiyonları
    - _Requirements: 1.1, 2.1, 4.1_

- [ ] 5. General Manager Panel - Main Layout
  - [ ] 5.1 Manager panel layout (/manager-panel)
    - Sidebar navigation
    - Main content area
    - Header with branch info
    - Responsive design
    - _Requirements: 3.1_
  
  - [ ] 5.2 Navigation ve routing
    - Staff Management tab
    - Activity Monitor tab
    - Task Manager tab
    - Settings tab
    - _Requirements: 3.1_

- [ ] 6. Staff Management Module
  - [ ] 6.1 Staff list ve management
    - Personel listesi görünümü
    - Personel arama ve filtreleme
    - Personel durumu (aktif/pasif) gösterimi
    - _Requirements: 3.1, 3.2_
  
  - [ ] 6.2 Staff CRUD operations
    - Yeni personel ekleme formu
    - Personel bilgileri düzenleme
    - Personel hesabı aktif/pasif yapma
    - Personel silme (soft delete)
    - _Requirements: 3.2, 3.3, 3.4_
  
  - [ ] 6.3 Role management
    - Personel rol yetkileri görünümü
    - Rol ekleme/çıkarma
    - Yetki geçmişi takibi
    - _Requirements: 3.3, 7.2_

- [ ] 7. Activity Monitor Module
  - [ ] 7.1 Activity logs display
    - Real-time activity feed
    - Activity filtreleme (personel, tarih, tip)
    - Activity detay görünümü
    - _Requirements: 4.1, 4.2, 4.3_
  
  - [ ] 7.2 Time tracking display
    - Personel giriş/çıkış saatleri
    - Çalışma süresi hesaplama
    - Devamsızlık takibi
    - _Requirements: 4.2_
  
  - [ ] 7.3 Performance analytics
    - Personel performans metrikleri
    - Hata oranları ve başarı durumları
    - Trend analizi grafikleri
    - _Requirements: 4.4_

- [ ] 8. Task Management Module
  - [ ] 8.1 Task list ve management
    - Görev listesi görünümü
    - Görev durumu takibi
    - Termin yaklaşan görevler
    - _Requirements: 5.1, 5.2_
  
  - [ ] 8.2 Task CRUD operations
    - Yeni görev oluşturma formu
    - Görev atama (personel seçimi)
    - Görev düzenleme ve güncelleme
    - Görev tamamlama/iptal etme
    - _Requirements: 5.1, 5.4_
  
  - [ ] 8.3 Task notifications
    - Termin uyarıları
    - Görev bildirimleri
    - Email/SMS entegrasyonu (opsiyonel)
    - _Requirements: 5.3_

- [ ] 9. Router ve Navigation Updates
  - [ ] 9.1 Yeni route'lar ekle
    - /staff-login
    - /manager-panel
    - /manager-panel/staff
    - /manager-panel/activities
    - /manager-panel/tasks
    - _Requirements: 1.1, 3.1_
  
  - [ ] 9.2 Protected routes ve guards
    - Staff authentication middleware
    - Role-based route protection
    - Manager panel access control
    - _Requirements: 2.4, 7.1_

- [ ] 10. Demo Integration ve Testing
  - [ ] 10.1 Demo flow completion
    - Tüm seviyeler için boş enter desteği
    - Demo data consistency
    - End-to-end demo akışı
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  
  - [ ] 10.2 Branch Selection güncelleme
    - Şube şifresi sonrası staff login'e yönlendirme
    - Manager panel erişim butonu
    - Demo şifre ipuçları güncelleme
    - _Requirements: 1.1_

- [ ] 11. Advanced Features
  - [ ] 11.1 Real-time notifications
    - WebSocket bağlantısı
    - Push notifications
    - Activity alerts
    - _Requirements: 5.3_
  
  - [ ] 11.2 Advanced analytics
    - Dashboard charts ve graphs
    - Export functionality
    - Advanced filtering
    - _Requirements: 4.4_
  
  - [ ] 11.3 Mobile optimization
    - Touch-friendly interface
    - Mobile-specific layouts
    - Offline capability
    - _Requirements: Tüm requirements_

- [ ] 12. Security ve Performance
  - [ ] 12.1 Security implementation
    - Password hashing (bcrypt)
    - JWT token management
    - Rate limiting
    - Input validation
    - _Requirements: 7.1, 7.2, 7.3, 7.4_
  
  - [ ] 12.2 Performance optimization
    - Database indexing
    - Query optimization
    - Caching implementation
    - Lazy loading
    - _Requirements: Tüm requirements_

- [ ] 13. Final Integration ve Polish
  - [ ] 13.1 Existing system integration
    - Dashboard'larda staff context
    - Activity logging integration
    - Logout functionality updates
    - _Requirements: 1.4, 4.1_
  
  - [ ] 13.2 UX improvements
    - Loading animations
    - Success/error feedback
    - Smooth transitions
    - Accessibility improvements
    - _Requirements: Tüm requirements_