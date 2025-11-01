# Restaurant Authentication System - Design Document

## Overview

Restaurant AI için çok seviyeli authentication sistemi tasarımı. Landing page → Restoran girişi → Şube seçimi → Rol seçimi akışı ile güvenli ve kullanıcı dostu deneyim sağlar.

## Architecture

### Authentication Flow
```
1. Landing Page (/)
   ├── Restoran Tanıtımı
   ├── Çözümler & Özellikler
   ├── İletişim Formu
   └── "Restoran Girişi" Button
   
2. Restaurant Login (/restaurant-login)
   ├── Restoran ID Input
   ├── Restoran Şifre Input
   └── Giriş → Branch Selection
   
3. Branch Selection (/branch-selection)
   ├── Genel Müdür Paneli Option
   ├── Şube Listesi
   ├── Şube Şifre Input
   └── Giriş → Role Selection
   
4. Role Selection (/role-selection) - Mevcut
   ├── 5 Role Kartı
   └── Dashboard'lara yönlendirme
```

### Database Schema Extensions
```sql
-- Restaurants table (mevcut)
restaurants (
  id, name, address, phone, email,
  restaurant_password VARCHAR(255), -- YENİ
  created_at, updated_at
)

-- Branches table (YENİ)
branches (
  id UUID PRIMARY KEY,
  restaurant_id UUID REFERENCES restaurants(id),
  name VARCHAR(255) NOT NULL,
  address TEXT,
  branch_password VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
)

-- User profiles update
user_profiles (
  id, restaurant_id,
  branch_id UUID REFERENCES branches(id), -- YENİ
  role, full_name, phone,
  created_at, updated_at
)
```

## Components and Interfaces

### 1. Landing Page Components
```typescript
// LandingPage.tsx
interface LandingPageProps {}

// HeroSection.tsx
interface HeroSectionProps {
  title: string
  subtitle: string
  ctaText: string
  onCtaClick: () => void
}

// FeaturesSection.tsx
interface Feature {
  icon: LucideIcon
  title: string
  description: string
  benefits: string[]
}

// ContactForm.tsx
interface ContactFormProps {
  onSubmit: (data: ContactData) => void
  isLoading: boolean
}
```

### 2. Authentication Components
```typescript
// RestaurantLogin.tsx
interface RestaurantLoginProps {
  onLogin: (credentials: RestaurantCredentials) => void
  isLoading: boolean
  error?: string
}

interface RestaurantCredentials {
  restaurantId: string
  password: string
}

// BranchSelection.tsx
interface BranchSelectionProps {
  branches: Branch[]
  onBranchSelect: (branchId: string, password: string) => void
  onManagerPanel: () => void
  isLoading: boolean
}

interface Branch {
  id: string
  name: string
  address: string
  isActive: boolean
}
```

### 3. Manager Panel Components
```typescript
// GeneralManagerPanel.tsx
interface GeneralManagerPanelProps {
  restaurant: Restaurant
  branches: Branch[]
  onAddBranch: (branch: NewBranch) => void
  onEditBranch: (branchId: string, updates: Partial<Branch>) => void
  onDeleteBranch: (branchId: string) => void
}

// BranchForm.tsx
interface BranchFormProps {
  branch?: Branch
  onSubmit: (data: BranchFormData) => void
  onCancel: () => void
  isLoading: boolean
}

interface BranchFormData {
  name: string
  address: string
  password: string
}
```

## Data Models

### Frontend State Management (Zustand)
```typescript
// authStore.ts
interface AuthState {
  // Current session
  currentRestaurant: Restaurant | null
  currentBranch: Branch | null
  currentUser: UserProfile | null
  
  // Authentication methods
  loginRestaurant: (credentials: RestaurantCredentials) => Promise<void>
  selectBranch: (branchId: string, password: string) => Promise<void>
  logout: () => void
  
  // Manager operations
  addBranch: (branch: NewBranch) => Promise<void>
  updateBranch: (branchId: string, updates: Partial<Branch>) => Promise<void>
  deleteBranch: (branchId: string) => Promise<void>
}

// uiStore.ts
interface UIState {
  isLoading: boolean
  error: string | null
  currentStep: 'landing' | 'restaurant-login' | 'branch-selection' | 'role-selection'
  
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setStep: (step: UIState['currentStep']) => void
}
```

### API Interfaces
```typescript
// Restaurant APIs
POST /api/auth/restaurant-login
{
  restaurantId: string
  password: string
}
Response: {
  restaurant: Restaurant
  branches: Branch[]
  token: string
}

// Branch APIs
POST /api/auth/branch-login
{
  branchId: string
  password: string
}
Response: {
  branch: Branch
  token: string
}

// Manager APIs
POST /api/branches
{
  name: string
  address: string
  password: string
}

GET /api/branches?restaurantId=xxx
PUT /api/branches/:id
DELETE /api/branches/:id
```

## Error Handling

### Authentication Errors
```typescript
enum AuthErrorType {
  INVALID_RESTAURANT_ID = 'invalid_restaurant_id',
  INVALID_RESTAURANT_PASSWORD = 'invalid_restaurant_password',
  INVALID_BRANCH_PASSWORD = 'invalid_branch_password',
  BRANCH_INACTIVE = 'branch_inactive',
  NETWORK_ERROR = 'network_error'
}

interface AuthError {
  type: AuthErrorType
  message: string
  field?: string
}
```

### Error Display Strategy
- Form field errors: Inline validation
- Authentication errors: Toast notifications
- Network errors: Retry mechanism
- Critical errors: Error boundary

## Testing Strategy

### Unit Tests
- Authentication form validation
- State management (Zustand stores)
- API response handling
- Error scenarios

### Integration Tests
- Complete authentication flow
- Manager panel operations
- Branch CRUD operations
- Role-based access control

### E2E Tests
- Landing page → Dashboard flow
- Manager panel workflows
- Mobile responsiveness
- Ngrok public access

## Ngrok Integration

### Development Setup
```bash
# Install ngrok
npm install -g ngrok

# Start backend
cd backend && npm run dev

# Start frontend  
cd frontend && npm run dev

# Expose frontend
ngrok http 5173

# Update CORS settings
FRONTEND_URL=https://xxx.ngrok.io
```

### Mobile Testing
- QR code generation for easy mobile access
- Responsive design validation
- Touch interaction testing
- Performance on mobile networks

## UI/UX Design Patterns

### Landing Page Design
```scss
// Modern, professional restaurant industry design
.hero-section {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  padding: 80px 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.cta-button {
  background: #f97316;
  padding: 16px 32px;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}
```

### Authentication Forms
```scss
.auth-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  transition: border-color 0.2s;
}

.form-input:focus {
  border-color: #f97316;
  outline: none;
}
```

### Loading States
```typescript
// Skeleton loaders for better UX
<div className="animate-pulse">
  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
</div>

// Button loading states
<button disabled={isLoading} className="relative">
  {isLoading && <Spinner className="absolute inset-0" />}
  <span className={isLoading ? 'opacity-0' : ''}>
    Giriş Yap
  </span>
</button>
```

## Security Considerations

### Password Security
- Minimum 8 karakter
- Büyük/küçük harf + rakam kombinasyonu
- Bcrypt hashing (backend)
- Rate limiting (5 deneme/dakika)

### Session Management
- JWT tokens (1 gün geçerlilik)
- Refresh token mechanism
- Automatic logout on inactivity
- Secure cookie storage

### API Security
- CORS configuration
- Request validation
- SQL injection prevention
- XSS protection

## Performance Optimization

### Code Splitting
```typescript
// Lazy load authentication pages
const LandingPage = lazy(() => import('./pages/LandingPage'))
const RestaurantLogin = lazy(() => import('./pages/RestaurantLogin'))
const BranchSelection = lazy(() => import('./pages/BranchSelection'))
```

### Caching Strategy
- Restaurant data: Session storage
- Branch list: Memory cache (5 min)
- Static assets: Browser cache
- API responses: SWR/React Query

### Bundle Optimization
- Tree shaking
- Image optimization
- CSS purging
- Gzip compression