const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 5000

app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://restaurant-demo-tr.loca.lt',
        /\.loca\.lt$/
    ],
    credentials: true
}))
app.use(express.json())

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Backend çalışıyor!',
        timestamp: new Date().toISOString()
    })
})

app.post('/api/auth/restaurant-login', (req, res) => {
    const { restaurantId, password } = req.body

    // Demo giriş
    if (!restaurantId && !password) {
        return res.json({
            status: 'success',
            message: 'Demo girişi başarılı',
            data: {
                restaurant: { id: 'demo-id', name: 'Demo Restaurant' },
                branches: [
                    {
                        id: 'branch-1',
                        name: 'Ana Şube',
                        address: 'Taksim, İstanbul',
                        is_active: true,
                        restaurant_id: 'demo-id'
                    },
                    {
                        id: 'branch-2',
                        name: 'Kadıköy Şubesi',
                        address: 'Kadıköy, İstanbul',
                        is_active: true,
                        restaurant_id: 'demo-id'
                    }
                ],
                token: 'demo-token'
            }
        })
    }

    res.status(401).json({
        status: 'error',
        message: 'Geçersiz giriş'
    })
})

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Test Backend running on port ${PORT}`)
    console.log(`📊 Local: http://localhost:${PORT}/api/health`)
    console.log(`🌐 Network: http://192.168.1.108:${PORT}/api/health`)
    console.log(`🌐 Network: http://172.21.80.1:${PORT}/api/health`)
})

app.post(
    '/api/auth/branch-login', (req, res) => {
        const { branchId, password } = req.body

        // Demo branch passwords
        const demoBranches = {
            'branch-1': { password: 'sube123', name: 'Ana Şube', address: 'Taksim, İstanbul' },
            'branch-2': { password: 'kadikoy123', name: 'Kadıköy Şubesi', address: 'Kadıköy, İstanbul' }
        }

        if (!branchId || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Branch ID ve şifre gerekli'
            })
        }

        const branch = demoBranches[branchId]
        if (!branch || branch.password !== password) {
            return res.status(401).json({
                status: 'error',
                message: 'Geçersiz şube ID veya şifre'
            })
        }

        res.json({
            status: 'success',
            message: 'Şube girişi başarılı',
            data: {
                branch: {
                    id: branchId,
                    name: branch.name,
                    address: branch.address,
                    is_active: true,
                    restaurant_id: 'demo-id'
                },
                restaurant: { id: 'demo-id', name: 'Demo Restaurant' },
                token: 'branch-token-' + branchId
            }
        })
    })

// New unified staff login (no branch required)
app.post('/api/auth/staff-login-new', (req, res) => {
    const { staffNumber, password } = req.body

    // Demo shortcut: Boş değerler için otomatik demo staff
    if (!staffNumber && !password) {
        const activeStaff = staffDatabase.filter(staff => staff.isActive)
        if (activeStaff.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Aktif personel bulunamadı'
            })
        }

        const demoStaffMember = activeStaff[0] // İlk personel

        // Update last login
        const staffIndex = staffDatabase.findIndex(s => s.id === demoStaffMember.id)
        if (staffIndex !== -1) {
            staffDatabase[staffIndex].lastLogin = new Date().toISOString()
        }

        return res.json({
            status: 'success',
            message: 'Demo personel girişi başarılı',
            data: {
                staff: {
                    id: demoStaffMember.id,
                    staffNumber: demoStaffMember.staffNumber,
                    fullName: demoStaffMember.fullName,
                    email: demoStaffMember.email,
                    phone: demoStaffMember.phone,
                    isActive: demoStaffMember.isActive,
                    authorizedBranches: demoStaffMember.authorizedBranches,
                    lastSelectedBranch: demoStaffMember.lastSelectedBranch
                },
                token: 'staff-demo-token-' + demoStaffMember.id
            }
        })
    }

    if (!staffNumber || !password) {
        return res.status(400).json({
            status: 'error',
            message: 'Personel numarası ve şifre gerekli'
        })
    }

    console.log('Staff login attempt:', { staffNumber, password })

    const staff = staffDatabase.find(s =>
        s.staffNumber === staffNumber &&
        s.password === password
    )

    if (!staff) {
        console.log('Staff not found for:', { staffNumber, password })
        return res.status(401).json({
            status: 'error',
            message: 'Geçersiz personel numarası veya şifre'
        })
    }

    if (!staff.isActive) {
        return res.status(403).json({
            status: 'error',
            message: 'Hesabınız pasif durumda. Yöneticinizle iletişime geçin.'
        })
    }

    // Update last login
    const staffIndex = staffDatabase.findIndex(s => s.id === staff.id)
    if (staffIndex !== -1) {
        staffDatabase[staffIndex].lastLogin = new Date().toISOString()
    }

    res.json({
        status: 'success',
        message: 'Personel girişi başarılı',
        data: {
            staff: {
                id: staff.id,
                staffNumber: staff.staffNumber,
                fullName: staff.fullName,
                email: staff.email,
                phone: staff.phone,
                isActive: staff.isActive,
                authorizedBranches: staff.authorizedBranches,
                lastSelectedBranch: staff.lastSelectedBranch
            },
            token: 'staff-token-' + staff.id + '-' + Date.now()
        }
    })
})

app.post('/api/auth/staff-login', (req, res) => {
    const { branchId, staffNumber, password } = req.body

    // Demo shortcut: Boş değerler için otomatik demo staff
    if (!staffNumber && !password) {
        const branchStaff = staffDatabase.filter(staff => staff.branchId === branchId && staff.isActive)
        if (branchStaff.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Bu şube için aktif personel bulunamadı'
            })
        }

        const demoStaffMember = branchStaff[0] // İlk personel

        // Update last login
        const staffIndex = staffDatabase.findIndex(s => s.id === demoStaffMember.id)
        if (staffIndex !== -1) {
            staffDatabase[staffIndex].lastLogin = new Date().toISOString()
        }

        return res.json({
            status: 'success',
            message: 'Demo personel girişi başarılı',
            data: {
                staff: {
                    id: demoStaffMember.id,
                    staffNumber: demoStaffMember.staffNumber,
                    fullName: demoStaffMember.fullName,
                    email: demoStaffMember.email,
                    phone: demoStaffMember.phone,
                    isActive: demoStaffMember.isActive,
                    branchId: branchId
                },
                authorizedRoles: demoStaffMember.roles.map(role => ({
                    role: role,
                    isAuthorized: true,
                    grantedBy: 'system',
                    grantedAt: new Date().toISOString()
                })),
                token: 'staff-demo-token-' + demoStaffMember.id
            }
        })
    }

    if (!branchId || !staffNumber || !password) {
        return res.status(400).json({
            status: 'error',
            message: 'Branch ID, personel numarası ve şifre gerekli'
        })
    }

    console.log('Staff login attempt:', { branchId, staffNumber, password })
    console.log('Available staff:', staffDatabase.map(s => ({ id: s.id, branchId: s.branchId, staffNumber: s.staffNumber })))

    const staff = staffDatabase.find(s =>
        s.branchId === branchId &&
        s.staffNumber === staffNumber &&
        s.password === password
    )

    if (!staff) {
        console.log('Staff not found for:', { branchId, staffNumber, password })
        return res.status(401).json({
            status: 'error',
            message: 'Geçersiz personel numarası veya şifre'
        })
    }

    if (!staff.isActive) {
        return res.status(403).json({
            status: 'error',
            message: 'Hesabınız pasif durumda. Yöneticinizle iletişime geçin.'
        })
    }

    // Update last login
    const staffIndex = staffDatabase.findIndex(s => s.id === staff.id)
    if (staffIndex !== -1) {
        staffDatabase[staffIndex].lastLogin = new Date().toISOString()
    }

    res.json({
        status: 'success',
        message: 'Personel girişi başarılı',
        data: {
            staff: {
                id: staff.id,
                staffNumber: staff.staffNumber,
                fullName: staff.fullName,
                email: staff.email,
                phone: staff.phone,
                isActive: staff.isActive,
                branchId: branchId
            },
            authorizedRoles: staff.roles.map(role => ({
                role: role,
                isAuthorized: true,
                grantedBy: 'system',
                grantedAt: new Date().toISOString()
            })),
            token: 'staff-token-' + staff.id + '-' + Date.now()
        }
    })
})

// Branch selection API
app.post('/api/auth/select-branch', (req, res) => {
    const { staffId, branchId } = req.body

    if (!staffId || !branchId) {
        return res.status(400).json({
            status: 'error',
            message: 'Staff ID ve Branch ID gerekli'
        })
    }

    const staffIndex = staffDatabase.findIndex(s => s.id === staffId)
    if (staffIndex === -1) {
        return res.status(404).json({
            status: 'error',
            message: 'Personel bulunamadı'
        })
    }

    const staff = staffDatabase[staffIndex]
    const authorizedBranch = staff.authorizedBranches.find(b => b.branchId === branchId)

    if (!authorizedBranch) {
        return res.status(403).json({
            status: 'error',
            message: 'Bu şube için yetkiniz yok'
        })
    }

    // Update last selected branch
    staffDatabase[staffIndex].lastSelectedBranch = branchId
    userPreferences[staffId] = { lastSelectedBranch: branchId }

    res.json({
        status: 'success',
        message: 'Şube seçimi başarılı',
        data: {
            selectedBranch: {
                branchId: authorizedBranch.branchId,
                branchName: authorizedBranch.branchName,
                roles: authorizedBranch.roles
            },
            authorizedRoles: authorizedBranch.roles.map(role => ({
                role: role,
                isAuthorized: true,
                grantedBy: 'system',
                grantedAt: new Date().toISOString()
            }))
        }
    })
})

app.post('/api/auth/role-select', (req, res) => {
    const { staffId, role } = req.body

    if (!staffId || !role) {
        return res.status(400).json({
            status: 'error',
            message: 'Staff ID ve rol gerekli'
        })
    }

    // Role to dashboard mapping
    const roleDashboards = {
        'garson': '/garson',
        'mutfak': '/mutfak',
        'muhasebe': '/muhasebe',
        'stok': '/stok',
        'denetim': '/denetim',
        'ik': '/ik',
        'manager': '/manager-panel'
    }

    const redirectUrl = roleDashboards[role]
    if (!redirectUrl) {
        return res.status(400).json({
            status: 'error',
            message: 'Geçersiz rol'
        })
    }

    res.json({
        status: 'success',
        message: 'Rol seçimi başarılı',
        data: {
            selectedRole: role,
            redirectUrl: redirectUrl,
            token: 'role-token-' + staffId + '-' + role + '-' + Date.now()
        }
    })
})

app.post('/api/activities', (req, res) => {
    const { staffId, actionType, actionDescription, targetResource, status = 'success' } = req.body

    if (!staffId || !actionType) {
        return res.status(400).json({
            status: 'error',
            message: 'Staff ID ve action type gerekli'
        })
    }

    const activity = {
        id: 'activity-' + Date.now(),
        staffId: staffId,
        actionType: actionType,
        actionDescription: actionDescription || actionType,
        targetResource: targetResource,
        status: status,
        ipAddress: req.ip || '127.0.0.1',
        userAgent: req.get('User-Agent') || 'Unknown',
        createdAt: new Date().toISOString()
    }

    res.json({
        status: 'success',
        message: 'Aktivite kaydedildi',
        data: activity
    })
})

app.get('/api/activities', (req, res) => {
    const { branchId, staffId, dateRange, limit = 50 } = req.query

    // Demo activities
    const demoActivities = [
        {
            id: 'activity-1',
            staffId: 'staff-1',
            staffName: 'Ahmet Yılmaz',
            actionType: 'LOGIN',
            actionDescription: 'Sisteme giriş yaptı',
            targetResource: 'dashboard',
            status: 'success',
            ipAddress: '192.168.1.100',
            createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString() // 30 min ago
        },
        {
            id: 'activity-2',
            staffId: 'staff-1',
            staffName: 'Ahmet Yılmaz',
            actionType: 'CREATE_ORDER',
            actionDescription: 'Yeni sipariş oluşturdu',
            targetResource: 'order_123',
            status: 'success',
            ipAddress: '192.168.1.100',
            createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString() // 15 min ago
        },
        {
            id: 'activity-3',
            staffId: 'staff-2',
            staffName: 'Ayşe Demir',
            actionType: 'UPDATE_INVOICE',
            actionDescription: 'Fatura güncelledi',
            targetResource: 'invoice_456',
            status: 'success',
            ipAddress: '192.168.1.101',
            createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString() // 5 min ago
        }
    ]

    let filteredActivities = demoActivities

    if (staffId) {
        filteredActivities = filteredActivities.filter(a => a.staffId === staffId)
    }

    // Limit results
    filteredActivities = filteredActivities.slice(0, parseInt(limit))

    res.json({
        status: 'success',
        data: filteredActivities,
        total: filteredActivities.length
    })
})

// In-memory staff database - Updated for multi-branch support
let staffDatabase = [
    {
        id: 'staff-1',
        staffNumber: '001',
        password: 'demo123',
        fullName: 'Ahmet Yılmaz',
        email: 'ahmet@demo.com',
        phone: '+90 555 001 001',
        isActive: true,
        authorizedBranches: [
            { branchId: 'branch-1', branchName: 'Ana Şube', roles: ['garson', 'mutfak'] },
            { branchId: 'branch-2', branchName: 'Kadıköy Şubesi', roles: ['garson'] }
        ],
        lastSelectedBranch: 'branch-1',
        createdAt: new Date().toISOString(),
        lastLogin: new Date(Date.now() - 1000 * 60 * 120).toISOString() // 2 hours ago
    },
    {
        id: 'staff-2',
        staffNumber: '002',
        password: 'demo123',
        fullName: 'Fatma Demir',
        email: 'fatma@demo.com',
        phone: '+90 555 002 002',
        isActive: true,
        authorizedBranches: [
            { branchId: 'branch-1', branchName: 'Ana Şube', roles: ['mutfak'] }
        ],
        lastSelectedBranch: 'branch-1',
        createdAt: new Date().toISOString(),
        lastLogin: new Date(Date.now() - 1000 * 60 * 60).toISOString() // 1 hour ago
    },
    {
        id: 'staff-3',
        staffNumber: '003',
        password: 'demo123',
        fullName: 'Mehmet Kaya',
        email: 'mehmet@demo.com',
        phone: '+90 555 003 003',
        isActive: true,
        authorizedBranches: [
            { branchId: 'branch-1', branchName: 'Ana Şube', roles: ['muhasebe'] },
            { branchId: 'branch-2', branchName: 'Kadıköy Şubesi', roles: ['muhasebe'] }
        ],
        lastSelectedBranch: 'branch-1',
        createdAt: new Date().toISOString(),
        lastLogin: new Date(Date.now() - 1000 * 60 * 1440).toISOString() // 1 day ago
    },
    {
        id: 'staff-4',
        staffNumber: '004',
        password: 'demo123',
        fullName: 'Ayşe Öz',
        email: 'ayse@demo.com',
        phone: '+90 555 004 004',
        isActive: true,
        authorizedBranches: [
            { branchId: 'branch-2', branchName: 'Kadıköy Şubesi', roles: ['stok'] }
        ],
        lastSelectedBranch: 'branch-2',
        createdAt: new Date().toISOString(),
        lastLogin: new Date(Date.now() - 1000 * 60 * 30).toISOString() // 30 min ago
    },
    {
        id: 'manager-1',
        staffNumber: '999',
        password: 'manager123',
        fullName: 'Mehmet Özkan',
        email: 'mehmet.ozkan@demo.com',
        phone: '+90 555 999 999',
        isActive: true,
        authorizedBranches: [
            { branchId: 'branch-1', branchName: 'Ana Şube', roles: ['manager'] },
            { branchId: 'branch-2', branchName: 'Kadıköy Şubesi', roles: ['manager'] }
        ],
        lastSelectedBranch: 'branch-1',
        createdAt: new Date().toISOString(),
        lastLogin: new Date(Date.now() - 1000 * 60 * 10).toISOString() // 10 min ago
    }
]

// User preferences for last selected branch
let userPreferences = {}

// Staff Management APIs
app.get('/api/staff', (req, res) => {
    const { branchId } = req.query

    let filteredStaff = staffDatabase

    if (branchId) {
        filteredStaff = staffDatabase.filter(staff =>
            staff.authorizedBranches && staff.authorizedBranches.some(branch => branch.branchId === branchId)
        )
    }

    res.json({
        status: 'success',
        data: filteredStaff.map(staff => {
            // For backward compatibility, show primary branch info
            const primaryBranch = staff.authorizedBranches && staff.authorizedBranches.length > 0
                ? staff.authorizedBranches[0]
                : { branchId: 'unknown', branchName: 'Bilinmeyen', roles: [] }

            // Collect all roles from all branches
            const allRoles = staff.authorizedBranches
                ? staff.authorizedBranches.flatMap(branch => branch.roles)
                : []
            const uniqueRoles = [...new Set(allRoles)]

            return {
                id: staff.id,
                staffNumber: staff.staffNumber,
                fullName: staff.fullName,
                email: staff.email,
                phone: staff.phone,
                isActive: staff.isActive,
                branchId: primaryBranch.branchId,
                branchName: primaryBranch.branchName,
                roles: uniqueRoles,
                authorizedBranches: staff.authorizedBranches,
                createdAt: staff.createdAt,
                lastLogin: staff.lastLogin
            }
        })
    })
})

app.post('/api/staff', (req, res) => {
    const { fullName, email, phone, staffNumber, password, branchId, branchIds, roles } = req.body

    // Support both single branch (branchId) and multiple branches (branchIds)
    const selectedBranches = branchIds && branchIds.length > 0 ? branchIds : (branchId ? [branchId] : [])

    if (!fullName || !staffNumber || !password || selectedBranches.length === 0 || !roles || roles.length === 0) {
        return res.status(400).json({
            status: 'error',
            message: 'Tüm alanlar gerekli ve en az bir şube seçilmeli'
        })
    }

    // Check if staff number already exists
    const existingStaff = staffDatabase.find(staff => staff.staffNumber === staffNumber)
    if (existingStaff) {
        return res.status(400).json({
            status: 'error',
            message: 'Bu personel numarası zaten kullanılıyor'
        })
    }

    // Get branch name
    const branches = {
        'branch-1': 'Ana Şube',
        'branch-2': 'Kadıköy Şubesi'
    }

    const newStaff = {
        id: 'staff-' + Date.now(),
        staffNumber,
        password,
        fullName,
        email: email || '',
        phone: phone || '',
        isActive: true,
        authorizedBranches: selectedBranches.map(branchId => ({
            branchId,
            branchName: branches[branchId] || 'Bilinmeyen Şube',
            roles: Array.isArray(roles) ? roles : [roles]
        })),
        lastSelectedBranch: selectedBranches[0], // First selected branch as default
        createdAt: new Date().toISOString(),
        lastLogin: null
    }

    staffDatabase.push(newStaff)

    res.json({
        status: 'success',
        message: 'Personel başarıyla eklendi',
        data: {
            id: newStaff.id,
            staffNumber: newStaff.staffNumber,
            fullName: newStaff.fullName,
            email: newStaff.email,
            phone: newStaff.phone,
            isActive: newStaff.isActive,
            branchId: newStaff.authorizedBranches[0].branchId,
            branchName: newStaff.authorizedBranches[0].branchName,
            roles: newStaff.authorizedBranches[0].roles,
            authorizedBranches: newStaff.authorizedBranches,
            createdAt: newStaff.createdAt,
            lastLogin: newStaff.lastLogin
        }
    })
})

app.put('/api/staff/:id', (req, res) => {
    const { id } = req.params
    const { fullName, email, phone, staffNumber, branchId, roles, isActive } = req.body

    const staffIndex = staffDatabase.findIndex(staff => staff.id === id)
    if (staffIndex === -1) {
        return res.status(404).json({
            status: 'error',
            message: 'Personel bulunamadı'
        })
    }

    // Check if staff number is being changed and already exists
    if (staffNumber && staffNumber !== staffDatabase[staffIndex].staffNumber) {
        const existingStaff = staffDatabase.find(staff => staff.staffNumber === staffNumber && staff.id !== id)
        if (existingStaff) {
            return res.status(400).json({
                status: 'error',
                message: 'Bu personel numarası zaten kullanılıyor'
            })
        }
    }

    // Get branch name
    const branches = {
        'branch-1': 'Ana Şube',
        'branch-2': 'Kadıköy Şubesi'
    }

    // Update staff
    const updatedStaff = {
        ...staffDatabase[staffIndex],
        fullName: fullName || staffDatabase[staffIndex].fullName,
        email: email !== undefined ? email : staffDatabase[staffIndex].email,
        phone: phone !== undefined ? phone : staffDatabase[staffIndex].phone,
        staffNumber: staffNumber || staffDatabase[staffIndex].staffNumber,
        branchId: branchId || staffDatabase[staffIndex].branchId,
        branchName: branchId ? branches[branchId] || 'Bilinmeyen Şube' : staffDatabase[staffIndex].branchName,
        roles: roles || staffDatabase[staffIndex].roles,
        isActive: isActive !== undefined ? isActive : staffDatabase[staffIndex].isActive
    }

    staffDatabase[staffIndex] = updatedStaff

    res.json({
        status: 'success',
        message: 'Personel başarıyla güncellendi',
        data: {
            id: updatedStaff.id,
            staffNumber: updatedStaff.staffNumber,
            fullName: updatedStaff.fullName,
            email: updatedStaff.email,
            phone: updatedStaff.phone,
            isActive: updatedStaff.isActive,
            branchId: updatedStaff.branchId,
            branchName: updatedStaff.branchName,
            roles: updatedStaff.roles,
            createdAt: updatedStaff.createdAt,
            lastLogin: updatedStaff.lastLogin
        }
    })
})

app.delete('/api/staff/:id', (req, res) => {
    const { id } = req.params

    const staffIndex = staffDatabase.findIndex(staff => staff.id === id)
    if (staffIndex === -1) {
        return res.status(404).json({
            status: 'error',
            message: 'Personel bulunamadı'
        })
    }

    staffDatabase.splice(staffIndex, 1)

    res.json({
        status: 'success',
        message: 'Personel başarıyla silindi'
    })
})