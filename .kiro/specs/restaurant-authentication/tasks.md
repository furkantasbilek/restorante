# Restaurant Authentication System - Implementation Plan

- [x] 1. Database Schema ve Test Data Setup

  - Supabase'de branches tablosu oluştur
  - restaurants tablosuna restaurant_password kolonu ekle
  - user_profiles tablosuna branch_id kolonu ekle
  - Test restaurant ve branch verileri ekle (boş enter ile giriş için)
  - _Requirements: 2.1, 3.1, 4.1_


- [x] 2. Backend Authentication API'leri


  - [ ] 2.1 Restaurant login endpoint (/api/auth/restaurant-login)
    - Restoran ID ve şifre doğrulama
    - JWT token oluşturma
    - Branch listesi döndürme

    - _Requirements: 2.2, 2.3_
  
  - [ ] 2.2 Branch login endpoint (/api/auth/branch-login)
    - Branch ID ve şifre doğrulama
    - Branch bilgilerini döndürme

    - Session yönetimi
    - _Requirements: 4.2, 4.3_
  
  - [ ] 2.3 Branch management endpoints
    - POST /api/branches (yeni şube ekleme)




    - GET /api/branches (şube listesi)
    - PUT /api/branches/:id (şube güncelleme)
    - DELETE /api/branches/:id (şube silme)
    - _Requirements: 3.2, 3.3, 3.4_


- [ ] 3. Frontend State Management (Zustand)
  - [ ] 3.1 Authentication store oluştur
    - Restaurant, branch, user state yönetimi




    - Login/logout fonksiyonları
    - Token yönetimi
    - _Requirements: 2.1, 4.1_
  
  - [ ] 3.2 UI store oluştur
    - Loading states

    - Error handling
    - Navigation step tracking
    - _Requirements: 6.1, 6.3, 6.4_

- [x] 4. Landing Page Implementation

  - [ ] 4.1 Ana landing page component
    - Hero section (restoran tanıtımı)
    - Features section (5 modül açıklaması)




    - Benefits section (çözümler)
    - Call-to-action buttons
    - _Requirements: 1.1, 1.2, 7.1, 7.3_
  
  - [ ] 4.2 Contact form component
    - İletişim bilgileri formu

    - Form validation
    - Email gönderimi (opsiyonel)
    - _Requirements: 1.3, 7.4_
  




  - [ ] 4.3 Responsive design ve animasyonlar
    - Mobile-first responsive layout
    - Smooth scroll animations
    - Hover effects ve transitions
    - _Requirements: 6.2_


- [ ] 5. Restaurant Login Page
  - [ ] 5.1 Restaurant login form
    - Restoran ID input field
    - Password input field
    - Form validation (real-time)
    - Test hesabı shortcut (boş enter = demo giriş)
    - _Requirements: 2.1, 2.2, 6.2_
  
  - [ ] 5.2 Authentication logic
    - API call integration
    - Error handling ve display
    - Loading states
    - Success redirect
    - _Requirements: 2.3, 2.4, 6.1, 6.3_

- [ ] 6. Branch Selection Page
  - [ ] 6.1 Branch selection interface
    - Mevcut şubeleri listeleme
    - Şube kartları (name, address)
    - Şube şifre input field
    - "Genel Müdür Paneli" button
    - _Requirements: 3.1, 4.1, 4.2_
  
  - [ ] 6.2 Branch authentication
    - Şube şifre doğrulama
    - Branch login API integration
    - Error handling
    - Role selection'a yönlendirme
    - _Requirements: 4.3, 4.4_

- [ ] 7. General Manager Panel
  - [ ] 7.1 Manager dashboard layout
    - Şube listesi görünümü
    - "Yeni Şube Ekle" button
    - Şube düzenleme/silme actions
    - Dashboard navigation
    - _Requirements: 3.1, 3.2_
  
  - [ ] 7.2 Branch management forms
    - Yeni şube ekleme formu
    - Şube düzenleme formu
    - Şube silme confirmation
    - Form validation ve error handling
    - _Requirements: 3.3, 3.4_
  
  - [ ] 7.3 Branch CRUD operations
    - Create branch API integration
    - Update branch API integration
    - Delete branch API integration
    - Real-time list updates
    - _Requirements: 3.2, 3.3, 3.4_

- [ ] 8. Router ve Navigation Updates
  - [ ] 8.1 Yeni route'lar ekle
    - / (Landing page)
    - /restaurant-login
    - /branch-selection
    - /manager-panel
    - /role-selection (mevcut güncelle)
    - _Requirements: 1.1, 2.1, 3.1, 4.1_
  
  - [ ] 8.2 Protected routes
    - Authentication middleware
    - Route guards
    - Redirect logic
    - _Requirements: 2.3, 4.3_

- [ ] 9. Ngrok Integration ve Mobile Testing
  - [ ] 9.1 Ngrok setup ve configuration
    - Ngrok kurulumu
    - CORS ayarları güncelleme
    - Public URL generation
    - _Requirements: 5.1, 5.2_
  
  - [ ] 9.2 Mobile optimization
    - Touch-friendly interface
    - Mobile responsive testing
    - Performance optimization
    - QR code generator (opsiyonel)
    - _Requirements: 5.3, 5.4_

- [ ]* 10. Testing ve Quality Assurance
  - [ ]* 10.1 Unit tests
    - Authentication store tests
    - Form validation tests
    - API integration tests
    - _Requirements: Tüm requirements_
  
  - [ ]* 10.2 E2E testing
    - Complete authentication flow
    - Manager panel operations
    - Mobile device testing
    - _Requirements: Tüm requirements_

- [ ] 11. Final Integration ve Polish
  - [ ] 11.1 Mevcut dashboard'larla entegrasyon
    - Role selection'dan dashboard'lara geçiş
    - User context preservation
    - Logout functionality
    - _Requirements: 4.4_
  
  - [ ] 11.2 UX improvements
    - Loading animations
    - Success/error feedback
    - Smooth transitions
    - Accessibility improvements
    - _Requirements: 6.1, 6.2, 6.3, 6.4_