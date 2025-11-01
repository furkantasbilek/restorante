-- Restaurant AI - Authentication System Database Schema
-- Bu dosya Supabase SQL Editor'de çalıştırılan tüm komutları içerir
-- Yeni session'larda referans için kullanılır

-- =============================================================================
-- 1. İLK KURULUM (Daha önce çalıştırıldı)
-- =============================================================================

-- Restaurants table (zaten mevcut)
CREATE TABLE restaurants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address TEXT,
  phone VARCHAR(50),
  email VARCHAR(255),
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User profiles table (zaten mevcut)
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  restaurant_id UUID REFERENCES restaurants(id),
  role VARCHAR(50) NOT NULL CHECK (role IN ('garson', 'mutfak', 'isletme', 'muhasebe', 'stok')),
  full_name VARCHAR(255),
  phone VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products, suppliers, invoices tables (zaten mevcut)
-- ... (diğer tablolar Cost Control için oluşturulmuştu)

-- =============================================================================
-- 2. AUTHENTICATION SYSTEM GÜNCELLEMELERİ (YENİ - 30.10.2025)
-- =============================================================================

-- 2.1. Restaurants tablosuna password kolonu ekle
ALTER TABLE restaurants 
ADD COLUMN restaurant_password VARCHAR(255) DEFAULT 'demo123';

-- 2.2. Branches tablosu oluştur
CREATE TABLE branches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  restaurant_id UUID REFERENCES restaurants(id) NOT NULL,
  name VARCHAR(255) NOT NULL,
  address TEXT,
  branch_password VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2.3. User profiles tablosuna branch_id ekle
ALTER TABLE user_profiles 
ADD COLUMN branch_id UUID REFERENCES branches(id);

-- 2.4. Test restaurant ekle
INSERT INTO restaurants (name, address, phone, email, restaurant_password) 
VALUES (
  'Demo Restaurant',
  'İstanbul, Türkiye',
  '+90 212 555 0123',
  'demo@restaurant-ai.com',
  'demo123'
);

-- 2.5. Test branches ekle
INSERT INTO branches (restaurant_id, name, address, branch_password)
SELECT 
  r.id,
  'Ana Şube',
  'Taksim, İstanbul',
  'sube123'
FROM restaurants r WHERE r.name = 'Demo Restaurant';

INSERT INTO branches (restaurant_id, name, address, branch_password)
SELECT 
  r.id,
  'Kadıköy Şubesi',
  'Kadıköy, İstanbul', 
  'kadikoy123'
FROM restaurants r WHERE r.name = 'Demo Restaurant';

-- 2.6. RLS policies güncelle
CREATE POLICY "Users can view branches of their restaurant" ON branches
  FOR SELECT USING (restaurant_id IN (
    SELECT restaurant_id FROM user_profiles WHERE id = auth.uid()
  ));

-- 2.7. Enable RLS
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- 3. TEST VERİLERİ KONTROLÜ
-- =============================================================================

-- Test restaurant kontrolü
SELECT * FROM restaurants WHERE name = 'Demo Restaurant';

-- Test branches kontrolü  
SELECT b.*, r.name as restaurant_name 
FROM branches b 
JOIN restaurants r ON b.restaurant_id = r.id;

-- =============================================================================
-- 4. DEMO GİRİŞ BİLGİLERİ
-- =============================================================================

/*
DEMO GİRİŞ BİLGİLERİ:

Restaurant Login:
- Restaurant ID: (boş bırak - otomatik demo)
- Password: (boş bırak - otomatik demo)

Branch Selection:
- Ana Şube: sube123
- Kadıköy Şubesi: kadikoy123

Bu bilgiler frontend'de boş enter ile otomatik doldurulacak.
*/

-- =============================================================================
-- 5. GELECEK GÜNCELLEMELERİ İÇİN NOTLAR
-- =============================================================================

/*
Eğer yeni tablolar veya güncellemeler gerekirse buraya eklenecek:

- User sessions table (JWT token yönetimi için)
- Audit logs table (giriş/çıkış logları için)  
- Restaurant settings table (özelleştirmeler için)
- Branch permissions table (rol bazlı yetkilendirme için)
*/