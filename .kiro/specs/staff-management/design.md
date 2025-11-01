# Staff Management System - Design Document

## Overview

Restaurant AI için kapsamlı personel yönetim sistemi tasarımı. Şube seçimi sonrası personel girişi, rol bazlı yetkilendirme, genel müdür paneli ve aktivite takip sistemi.

## Architecture

### Authentication Flow Update
```
1. Landing Page (/)
2. Restaurant Login (/restaurant-login)
3. Branch Selection (/branch-selection)
4. Staff Login (/staff-login) - YENİ
5. Role Selection (/role-selection) - GÜNCELLENDİ
6. Dashboard Routes - MEVCUT
7. General Manager Panel (/manager-panel) - YENİ
```

### Database Schema Extensions
```sql
-- Staff table (YENİ)
staff (
  id UUID PRIMARY KEY,
  branch_id UUID REFERENCES branches(id),
  staff_number VARCHAR(20) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  hire_date DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
)

-- Staff roles table (YENİ)
staff_roles (
  id UUID PRIMARY KEY,
  staff_id UUID REFERENCES staff(id),
  role VARCHAR(50) NOT NULL, -- garson, mutfak, isletme, muhasebe, stok
  is_authorized BOOLEAN DEFAULT true,
  granted_by UUID REFERENCES staff(id),
  granted_at TIMESTAMP DEFAULT NOW()
)

-- Activity logs table (YENİ)
activity_logs (
  id UUID PRIMARY KEY,
  staff_id UUID REFERENCES staff(id),
  branch_id UUID REFERENCES branches(id),
  action_type VARCHAR(100) NOT NULL,
  action_description TEXT,
  target_resource VARCHAR(255),
  status VARCHAR(50) DEFAULT 'success', -- success, error, warning
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
)

-- Time tracking table (YENİ)
time_tracking (
  id UUID PRIMARY KEY,
  staff_id UUID REFERENCES staff(id),
  branch_id UUID REFERENCES branches(id),
  clock_in TIMESTAMP,
  clock_out TIMESTAMP,
  break_start TIMESTAMP,
  break_end TIMESTAMP,
  total_hours DECIMAL(4,2),
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
)

-- Tasks table (YENİ)
tasks (
  id UUID PRIMARY KEY,
  assigned_to UUID REFERENCES staff(id),
  assigned_by UUID REFERENCES staff(id),
  branch_id UUID REFERENCES branches(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  priority VARCHAR(20) DEFAULT 'medium', -- low, medium, high, urgent
  status VARCHAR(50) DEFAULT 'pending', -- pending, in_progress, completed, cancelled
  due_date TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
)
```

## Components and Interfaces

### 1. Staff Login Components
```typescript
// StaffLogin.tsx
interface StaffLoginProps {
  branchId: string
  branchName: string
}

interface StaffCredentials {
  staffNumber: string
  password: string
}

// StaffRoleSelection.tsx
interface StaffRole {
  role: string
  isAuthorized: boolean
  grantedBy: string
  grantedAt: string
}

interface StaffRoleSelectionProps {
  staff: Staff
  authorizedRoles: StaffRole[]
  onRoleSelect: (role: string) => void
}
```

### 2. General Manager Panel Components
```typescript
// GeneralManagerPanel.tsx
interface GeneralManagerPanelProps {
  branch: Branch
  currentUser: Staff
}

// StaffManagement.tsx
interface StaffManagementProps {
  staff: Staff[]
  onAddStaff: (staff: NewStaff) => void
  onUpdateStaff: (staffId: string, updates: Partial<Staff>) => void
  onDeactivateStaff: (staffId: string) => void
}

// ActivityMonitor.tsx
interface ActivityMonitorProps {
  activities: ActivityLog[]
  timeRange: DateRange
  staffFilter?: string[]
}

// TaskManager.tsx
interface TaskManagerProps {
  tasks: Task[]
  staff: Staff[]
  onCreateTask: (task: NewTask) => void
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void
}
```

### 3. Staff Profile Components
```typescript
// StaffProfile.tsx
interface StaffProfileProps {
  staff: Staff
  roles: StaffRole[]
  recentActivities: ActivityLog[]
  currentTasks: Task[]
}

// RolePermissions.tsx
interface RolePermissionsProps {
  staffId: string
  availableRoles: string[]
  currentRoles: StaffRole[]
  onGrantRole: (role: string) => void
  onRevokeRole: (roleId: string) => void
}
```

## Data Models

### Frontend State Management Updates
```typescript
// authStore.ts (GÜNCELLENDİ)
interface AuthState {
  // Existing...
  currentStaff: Staff | null
  staffRoles: StaffRole[]
  
  // New methods
  loginStaff: (staffNumber: string, password: string) => Promise<void>
  selectRole: (role: string) => Promise<void>
  logActivity: (action: ActivityLog) => Promise<void>
  clockIn: () => Promise<void>
  clockOut: () => Promise<void>
}

// staffStore.ts (YENİ)
interface StaffState {
  // Staff management
  allStaff: Staff[]
  currentStaffProfile: Staff | null
  
  // Activity tracking
  activityLogs: ActivityLog[]
  timeEntries: TimeEntry[]
  
  // Task management
  tasks: Task[]
  
  // Methods
  fetchStaff: (branchId: string) => Promise<void>
  createStaff: (staff: NewStaff) => Promise<void>
  updateStaff: (staffId: string, updates: Partial<Staff>) => Promise<void>
  deactivateStaff: (staffId: string) => Promise<void>
  
  fetchActivities: (filters: ActivityFilters) => Promise<void>
  logActivity: (activity: NewActivityLog) => Promise<void>
  
  fetchTasks: (staffId?: string) => Promise<void>
  createTask: (task: NewTask) => Promise<void>
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>
}
```

### API Interfaces
```typescript
// Staff APIs
POST /api/auth/staff-login
{
  branchId: string
  staffNumber: string
  password: string
}
Response: {
  staff: Staff
  authorizedRoles: StaffRole[]
  token: string
}

POST /api/auth/role-select
{
  staffId: string
  role: string
}
Response: {
  success: boolean
  redirectUrl: string
}

// Staff Management APIs
GET /api/staff?branchId=xxx
POST /api/staff
PUT /api/staff/:id
DELETE /api/staff/:id

// Activity Tracking APIs
GET /api/activities?branchId=xxx&staffId=xxx&dateRange=xxx
POST /api/activities
GET /api/time-tracking?staffId=xxx&date=xxx
POST /api/time-tracking/clock-in
POST /api/time-tracking/clock-out

// Task Management APIs
GET /api/tasks?assignedTo=xxx&status=xxx
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id
```

## UI/UX Design Patterns

### Staff Login Design
```scss
.staff-login {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  
  .login-card {
    background: white;
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 20px 25px rgba(0,0,0,0.1);
  }
  
  .staff-number-input {
    font-family: 'Courier New', monospace;
    letter-spacing: 2px;
    text-align: center;
  }
}
```

### General Manager Panel Design
```scss
.manager-panel {
  display: grid;
  grid-template-columns: 250px 1fr;
  min-height: 100vh;
  
  .sidebar {
    background: #1f2937;
    color: white;
    padding: 1rem;
  }
  
  .main-content {
    background: #f9fafb;
    padding: 2rem;
  }
}

.staff-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  border: 2px solid transparent;
  transition: all 0.2s;
  
  &:hover {
    border-color: #3b82f6;
    transform: translateY(-2px);
  }
  
  &.inactive {
    opacity: 0.6;
    background: #f3f4f6;
  }
}
```

### Activity Monitor Design
```scss
.activity-monitor {
  .activity-item {
    display: flex;
    align-items: center;
    padding: 0.75rem;
    border-bottom: 1px solid #e5e7eb;
    
    .status-indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-right: 0.75rem;
      
      &.success { background: #10b981; }
      &.error { background: #ef4444; }
      &.warning { background: #f59e0b; }
    }
  }
  
  .time-filter {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
    
    button {
      padding: 0.5rem 1rem;
      border-radius: 6px;
      border: 1px solid #d1d5db;
      
      &.active {
        background: #3b82f6;
        color: white;
        border-color: #3b82f6;
      }
    }
  }
}
```

## Security Considerations

### Role-Based Access Control
```typescript
// Permission matrix
const ROLE_PERMISSIONS = {
  garson: ['view_orders', 'create_orders', 'view_tables'],
  mutfak: ['view_orders', 'update_order_status', 'view_inventory'],
  muhasebe: ['view_financial', 'create_invoices', 'view_reports'],
  stok: ['view_inventory', 'update_inventory', 'create_purchase_orders'],
  isletme: ['view_all', 'create_all', 'update_all', 'delete_all'],
  manager: ['manage_staff', 'view_activities', 'create_tasks', 'system_settings']
}

// Access control middleware
const checkPermission = (requiredPermission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.currentRole
    const permissions = ROLE_PERMISSIONS[userRole] || []
    
    if (!permissions.includes(requiredPermission)) {
      return res.status(403).json({ error: 'Insufficient permissions' })
    }
    
    next()
  }
}
```

### Activity Logging
```typescript
// Automatic activity logging
const logActivity = async (
  staffId: string,
  action: string,
  resource?: string,
  status: 'success' | 'error' | 'warning' = 'success'
) => {
  await supabase.from('activity_logs').insert({
    staff_id: staffId,
    branch_id: getCurrentBranchId(),
    action_type: action,
    action_description: generateDescription(action, resource),
    target_resource: resource,
    status,
    ip_address: getClientIP(),
    user_agent: getUserAgent()
  })
}

// Usage examples
await logActivity(staffId, 'LOGIN', 'staff_dashboard')
await logActivity(staffId, 'CREATE_ORDER', `order_${orderId}`)
await logActivity(staffId, 'UPDATE_INVENTORY', `product_${productId}`)
```

## Performance Optimization

### Caching Strategy
```typescript
// Staff data caching
const staffCache = new Map<string, Staff[]>()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

const getCachedStaff = (branchId: string): Staff[] | null => {
  const cached = staffCache.get(branchId)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data
  }
  return null
}

// Activity logs pagination
const getActivities = async (
  branchId: string,
  page: number = 1,
  limit: number = 50
) => {
  const offset = (page - 1) * limit
  
  return await supabase
    .from('activity_logs')
    .select('*, staff:staff_id(full_name)')
    .eq('branch_id', branchId)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)
}
```

### Real-time Updates
```typescript
// Supabase real-time subscriptions
const subscribeToStaffUpdates = (branchId: string) => {
  return supabase
    .channel('staff_updates')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'staff',
        filter: `branch_id=eq.${branchId}`
      },
      (payload) => {
        updateStaffStore(payload)
      }
    )
    .subscribe()
}

const subscribeToActivityLogs = (branchId: string) => {
  return supabase
    .channel('activity_logs')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'activity_logs',
        filter: `branch_id=eq.${branchId}`
      },
      (payload) => {
        addActivityToStore(payload.new)
      }
    )
    .subscribe()
}
```

## Demo Data Structure

### Demo Staff Accounts
```typescript
const DEMO_STAFF = {
  'branch-1': [
    {
      id: 'staff-1',
      staffNumber: '001',
      password: 'demo123',
      fullName: 'Ahmet Yılmaz',
      roles: ['garson', 'mutfak'],
      isActive: true
    },
    {
      id: 'staff-2',
      staffNumber: '002',
      password: 'demo123',
      fullName: 'Ayşe Demir',
      roles: ['muhasebe'],
      isActive: true
    },
    {
      id: 'manager-1',
      staffNumber: '999',
      password: 'manager123',
      fullName: 'Mehmet Özkan',
      roles: ['manager'],
      isActive: true
    }
  ]
}

// Demo shortcut: Boş enter = staff-1 (001)
const handleDemoStaffLogin = () => {
  return DEMO_STAFF['branch-1'][0]
}
```