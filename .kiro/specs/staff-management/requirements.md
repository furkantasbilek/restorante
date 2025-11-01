# Staff Management System - Requirements

## Introduction

Restaurant AI sistemine kapsamlı personel yönetim sistemi eklenmesi. Sistem personel girişi, rol bazlı yetkilendirme, genel müdür paneli ve personel takip sistemi içerecek.

## Glossary

- **Staff_Login**: Personel giriş sistemi (personel no + şifre)
- **Role_Dashboard**: Rol bazlı dashboard sistemi
- **General_Manager_Panel**: Genel müdür yönetim paneli
- **Staff_Profile**: Personel profil ve yetki sistemi
- **Activity_Log**: Personel eylem takip sistemi
- **Time_Tracking**: İş giriş/çıkış takip sistemi
- **Task_Management**: Görev ve zaman termin sistemi

## Requirements

### Requirement 1

**User Story:** Personel olarak, şube seçtikten sonra personel numarası ve şifre ile giriş yapmak istiyorum.

#### Acceptance Criteria

1. WHEN şube şifresi doğru girildiğinde, THE Staff_Login SHALL personel giriş formunu gösterecek
2. WHILE personel giriş formunda, THE Staff_Login SHALL personel numarası ve şifre alanları sunacak
3. WHEN boş enter yapıldığında, THE Staff_Login SHALL demo personel girişi yapacak
4. WHERE geçerli credentials girildiğinde, THE Staff_Login SHALL rol seçim sayfasına yönlendirecek

### Requirement 2

**User Story:** Personel olarak, yetkili olduğum rolleri görmek ve seçmek istiyorum.

#### Acceptance Criteria

1. WHEN personel girişi başarılı olduğunda, THE Role_Dashboard SHALL yetkili rolleri listeleyecek
2. WHILE rol seçiminde, THE Role_Dashboard SHALL sadece yetkili rolleri gösterecek
3. WHEN rol seçildiğinde, THE Role_Dashboard SHALL ilgili dashboard'a yönlendirecek
4. IF yetkisiz role erişim denenirse, THEN THE Role_Dashboard SHALL hata mesajı gösterecek

### Requirement 3

**User Story:** Genel müdür olarak, tüm personeli yönetmek ve yetkilerini kontrol etmek istiyorum.

#### Acceptance Criteria

1. WHEN genel müdür paneline girildiğinde, THE General_Manager_Panel SHALL personel listesini gösterecek
2. WHILE personel yönetiminde, THE General_Manager_Panel SHALL personel ekleme/düzenleme/silme imkanı sunacak
3. WHEN personel bilgileri düzenlendiğinde, THE General_Manager_Panel SHALL rol yetkilerini ayarlayacak
4. WHERE hesap durumu değiştirildiğinde, THE General_Manager_Panel SHALL aktif/pasif durumu güncelleyecek

### Requirement 4

**User Story:** Genel müdür olarak, personel aktivitelerini ve iş giriş/çıkışlarını takip etmek istiyorum.

#### Acceptance Criteria

1. WHEN personel aktivite logları görüntülendiğinde, THE Activity_Log SHALL tüm eylemleri listeleyecek
2. WHILE iş takibi yapılırken, THE Time_Tracking SHALL giriş/çıkış saatlerini kaydetecek
3. WHEN eylem analizi yapıldığında, THE Activity_Log SHALL hata ve başarı durumlarını gösterecek
4. WHERE performans değerlendirmesi istendiğinde, THE Activity_Log SHALL detaylı raporlar sunacak

### Requirement 5

**User Story:** Genel müdür olarak, personele görevler atamak ve zaman terminleri belirlemek istiyorum.

#### Acceptance Criteria

1. WHEN görev oluşturulduğunda, THE Task_Management SHALL görev detayları ve termin tarihi kaydetecek
2. WHILE görev takibi yapılırken, THE Task_Management SHALL ilerleme durumunu gösterecek
3. WHEN termin yaklaştığında, THE Task_Management SHALL uyarı bildirimleri gönderecek
4. WHERE görev tamamlandığında, THE Task_Management SHALL tamamlanma durumunu kaydetecek

### Requirement 6

**User Story:** Sistem kullanıcısı olarak, tüm giriş seviyelerinde boş enter ile demo erişimi yapmak istiyorum.

#### Acceptance Criteria

1. WHEN restaurant login'de boş enter yapıldığında, THE System SHALL demo restaurant'a giriş yapacak
2. WHEN branch selection'da boş enter yapıldığında, THE System SHALL demo şubeye giriş yapacak
3. WHEN staff login'de boş enter yapıldığında, THE System SHALL demo personele giriş yapacak
4. WHERE herhangi bir seviyede demo giriş yapıldığında, THE System SHALL ilgili demo verilerini yükleyecek

### Requirement 7

**User Story:** Genel müdür olarak, sistem güvenliğini sağlamak ve yetkisiz erişimleri engellemek istiyorum.

#### Acceptance Criteria

1. WHEN personel hesabı oluşturulduğunda, THE Staff_Profile SHALL güvenli şifre gerektiriecek
2. WHILE yetki değişiklikleri yapılırken, THE General_Manager_Panel SHALL onay mekanizması çalıştıracak
3. WHEN şüpheli aktivite tespit edildiğinde, THE Activity_Log SHALL güvenlik uyarısı oluşturacak
4. WHERE hesap kilitlendiğinde, THE Staff_Profile SHALL sadece genel müdürün erişimine izin verecek