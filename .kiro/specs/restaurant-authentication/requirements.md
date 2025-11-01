# Restaurant Authentication System - Requirements

## Introduction

Restaurant AI sistemine çok seviyeli authentication sistemi eklenmesi. Sistem restoran → şube → rol bazlı erişim kontrolü sağlayacak ve online erişim için ngrok entegrasyonu içerecek.

## Glossary

- **Restaurant_System**: Ana Restaurant AI uygulaması
- **Landing_Page**: Restoran tanıtım ve giriş sayfası
- **Restaurant_Login**: Restoran seviyesi authentication
- **Branch_Selection**: Şube seçim ve authentication
- **Role_Dashboard**: Mevcut rol bazlı dashboard sistemi
- **General_Manager_Panel**: Genel müdür yönetim paneli
- **Ngrok_Service**: Localhost'u online erişilebilir yapan servis

## Requirements

### Requirement 1

**User Story:** Potansiyel müşteri olarak, Restaurant AI yazılımının özelliklerini görmek ve demo talep etmek istiyorum.

#### Acceptance Criteria

1. WHEN kullanıcı ana URL'e girdiğinde, THE Restaurant_System SHALL yazılım tanıtım sayfası gösterecek
2. WHILE landing page görüntülenirken, THE Restaurant_System SHALL "Restaurant AI nedir?" açıklamasını gösterecek
3. WHEN "Neler yapabilirsiniz?" bölümü görüntülendiğinde, THE Restaurant_System SHALL 5 ana modülü (Cost Control, Designer, Social Media, vb.) açıklayacak
4. WHERE fiyatlandırma bilgisi istendiğinde, THE Restaurant_System SHALL aylık abonelik paketlerini gösterecek
5. WHEN "Demo İste" butonuna tıklandığında, THE Restaurant_System SHALL demo giriş seçenekleri sunacak

### Requirement 2

**User Story:** Restoran yöneticisi olarak, restoran ID ve şifresi ile sisteme giriş yapmak istiyorum.

#### Acceptance Criteria

1. WHEN kullanıcı "Restoran Girişi" seçtiğinde, THE Restaurant_System SHALL restoran login formunu gösterecek
2. WHILE login formunda, THE Restaurant_System SHALL restoran ID ve şifre alanları sunacak
3. WHEN geçerli credentials girildiğinde, THE Restaurant_System SHALL şube seçim sayfasına yönlendirecek
4. IF geçersiz credentials girilirse, THEN THE Restaurant_System SHALL hata mesajı gösterecek

### Requirement 3

**User Story:** Genel müdür olarak, şubelerimi yönetmek ve yeni şube eklemek istiyorum.

#### Acceptance Criteria

1. WHEN restoran girişi başarılı olduğunda, THE Restaurant_System SHALL genel müdür paneli seçeneği sunacak
2. WHILE genel müdür panelinde, THE Restaurant_System SHALL mevcut şubeleri listeleyecek
3. WHEN "Yeni Şube Ekle" butonuna tıklandığında, THE Restaurant_System SHALL şube ekleme formunu gösterecek
4. WHERE şube bilgileri girildiğinde, THE Restaurant_System SHALL şubeyi database'e kaydetecek

### Requirement 4

**User Story:** Şube çalışanı olarak, şubemi seçip şube şifresi ile giriş yapmak istiyorum.

#### Acceptance Criteria

1. WHEN şube seçim sayfasında, THE Restaurant_System SHALL mevcut şubeleri listeleyecek
2. WHILE şube seçilirken, THE Restaurant_System SHALL şube şifre alanı gösterecek
3. WHEN geçerli şube şifresi girildiğinde, THE Restaurant_System SHALL rol seçim sayfasına yönlendirecek
4. IF geçersiz şube şifresi girilirse, THEN THE Restaurant_System SHALL hata mesajı gösterecek

### Requirement 5

**User Story:** Geliştirici olarak, localhost'u online erişilebilir yapmak istiyorum.

#### Acceptance Criteria

1. WHEN ngrok komutu çalıştırıldığında, THE Ngrok_Service SHALL public URL oluşturacak
2. WHILE ngrok aktifken, THE Restaurant_System SHALL mobil cihazlardan erişilebilir olacak
3. WHEN public URL paylaşıldığında, THE Restaurant_System SHALL partnerlerden feedback alınabilecek
4. WHERE ngrok durduğunda, THE Restaurant_System SHALL sadece localhost'tan erişilebilir olacak

### Requirement 6

**User Story:** Sistem kullanıcısı olarak, güvenli ve kullanıcı dostu authentication deneyimi yaşamak istiyorum.

#### Acceptance Criteria

1. WHEN herhangi bir authentication adımında, THE Restaurant_System SHALL loading states gösterecek
2. WHILE form doldurulurken, THE Restaurant_System SHALL real-time validation sağlayacak
3. WHEN hata oluştuğunda, THE Restaurant_System SHALL açık hata mesajları gösterecek
4. WHERE başarılı işlem olduğunda, THE Restaurant_System SHALL success feedback verecek

### Requirement 7

**User Story:** Potansiyel müşteri olarak, Restaurant AI yazılımının fiyatlandırmasını ve demo erişimini öğrenmek istiyorum.

#### Acceptance Criteria

1. WHEN fiyatlandırma bölümü görüntülendiğinde, THE Restaurant_System SHALL farklı abonelik paketlerini gösterecek
2. WHILE paket bilgileri görüntülenirken, THE Restaurant_System SHALL her paketin özelliklerini listeleyecek
3. WHEN demo talep edildiğinde, THE Restaurant_System SHALL "Demo Giriş" butonunu gösterecek
4. WHERE iletişim gerektiğinde, THE Restaurant_System SHALL satış ekibi iletişim bilgilerini sunacak