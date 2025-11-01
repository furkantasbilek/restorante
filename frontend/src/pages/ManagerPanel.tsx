import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Users, Activity, CheckSquare, BarChart3, LogOut, Settings } from 'lucide-react'
import StaffManagement from '../components/StaffManagement'

const ManagerPanel: React.FC = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const branchName = searchParams.get('branchName') || 'Demo Şube'
    const [activeModule, setActiveModule] = useState<string | null>(null)

    const handleLogout = () => {
        navigate('/manager-login?branchId=branch-1&branchName=' + encodeURIComponent(branchName))
    }

    const modules = [
        {
            id: 'staff-management',
            title: 'Personel Yönetimi',
            description: 'Personel hesapları, roller ve yetkiler',
            icon: Users,
            color: 'purple',
            status: 'active'
        },
        {
            id: 'activity-tracking',
            title: 'Aktivite Takibi',
            description: 'Real-time eylem logları ve performans',
            icon: Activity,
            color: 'blue',
            status: 'active'
        },
        {
            id: 'task-management',
            title: 'Görev Yönetimi',
            description: 'Görev atama, termin takibi ve bildirimler',
            icon: CheckSquare,
            color: 'green',
            status: 'active'
        },
        {
            id: 'general-statistics',
            title: 'Genel İstatistikler',
            description: 'Performans analizi ve raporlar',
            icon: BarChart3,
            color: 'orange',
            status: 'active'
        }
    ]

    if (activeModule) {
        return renderModuleContent(activeModule, setActiveModule, branchName, handleLogout)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                                <Settings className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-semibold text-gray-900">
                                    Genel Müdür Paneli
                                </h1>
                                <p className="text-sm text-gray-500">{branchName}</p>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Çıkış Yap</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        👨‍💼 Hoş Geldiniz
                    </h1>
                    <p className="text-lg text-gray-600">
                        Yönetim modüllerini seçerek işlemlerinizi gerçekleştirebilirsiniz
                    </p>
                </div>

                {/* Modules Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {modules.map((module) => {
                        const IconComponent = module.icon
                        const colorClasses = {
                            purple: 'bg-purple-500 hover:bg-purple-600 from-purple-50 to-purple-100',
                            blue: 'bg-blue-500 hover:bg-blue-600 from-blue-50 to-blue-100',
                            green: 'bg-green-500 hover:bg-green-600 from-green-50 to-green-100',
                            orange: 'bg-orange-500 hover:bg-orange-600 from-orange-50 to-orange-100'
                        }

                        return (
                            <div
                                key={module.id}
                                onClick={() => setActiveModule(module.id)}
                                className={`bg-gradient-to-br ${colorClasses[module.color as keyof typeof colorClasses].split(' ').slice(2).join(' ')} rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200 transform hover:scale-105`}
                            >
                                <div className={`w-12 h-12 ${colorClasses[module.color as keyof typeof colorClasses].split(' ').slice(0, 2).join(' ')} rounded-lg flex items-center justify-center mb-4 transition-colors`}>
                                    <IconComponent className="w-6 h-6 text-white" />
                                </div>

                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {module.title}
                                </h3>

                                <p className="text-sm text-gray-600 mb-4">
                                    {module.description}
                                </p>

                                <div className="flex items-center justify-between">
                                    <span className="text-xs bg-white bg-opacity-50 px-2 py-1 rounded-full text-gray-700">
                                        {module.status === 'active' ? 'Aktif' : 'Yakında'}
                                    </span>
                                    <ArrowLeft className="w-4 h-4 text-gray-600 transform rotate-180" />
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Quick Stats */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Toplam Personel</p>
                                <p className="text-2xl font-bold text-gray-900">12</p>
                            </div>
                            <Users className="w-8 h-8 text-purple-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Aktif Görevler</p>
                                <p className="text-2xl font-bold text-gray-900">8</p>
                            </div>
                            <CheckSquare className="w-8 h-8 text-green-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Bugünkü Aktivite</p>
                                <p className="text-2xl font-bold text-gray-900">47</p>
                            </div>
                            <Activity className="w-8 h-8 text-blue-500" />
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Performans</p>
                                <p className="text-2xl font-bold text-gray-900">94%</p>
                            </div>
                            <BarChart3 className="w-8 h-8 text-orange-500" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Module Content Renderer
const renderModuleContent = (
    moduleId: string,
    setActiveModule: (module: string | null) => void,
    branchName: string,
    handleLogout: () => void
) => {
    const moduleContents = {
        'staff-management': <StaffManagement />,
        'activity-tracking': <ActivityTrackingModule />,
        'task-management': <TaskManagementModule />,
        'general-statistics': <GeneralStatisticsModule />
    }

    const moduleNames = {
        'staff-management': 'Personel Yönetimi',
        'activity-tracking': 'Aktivite Takibi',
        'task-management': 'Görev Yönetimi',
        'general-statistics': 'Genel İstatistikler'
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setActiveModule(null)}
                                className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span>Ana Panele Dön</span>
                            </button>
                            <div className="h-6 w-px bg-gray-300" />
                            <div>
                                <h1 className="text-lg font-semibold text-gray-900">
                                    {moduleNames[moduleId as keyof typeof moduleNames]}
                                </h1>
                                <p className="text-sm text-gray-500">{branchName}</p>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Çıkış Yap</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Module Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {moduleContents[moduleId as keyof typeof moduleContents]}
            </div>
        </div>
    )
}

// Staff Management Module
const StaffManagementModule: React.FC = () => {
    const [staffList, setStaffList] = useState([
        { id: 1, name: 'Ahmet Yılmaz', role: 'Garson', status: 'active', lastLogin: '2 saat önce' },
        { id: 2, name: 'Fatma Demir', role: 'Mutfak', status: 'active', lastLogin: '1 saat önce' },
        { id: 3, name: 'Mehmet Kaya', role: 'Muhasebe', status: 'inactive', lastLogin: '1 gün önce' },
        { id: 4, name: 'Ayşe Öz', role: 'Stok', status: 'active', lastLogin: '30 dk önce' }
    ])

    const [showAddForm, setShowAddForm] = useState(false)
    const [newStaff, setNewStaff] = useState({ name: '', role: '', username: '', password: '' })

    const roles = ['Garson', 'Mutfak', 'Muhasebe', 'Stok', 'İşletme']

    const handleAddStaff = () => {
        if (newStaff.name && newStaff.role && newStaff.username && newStaff.password) {
            const newId = Math.max(...staffList.map(s => s.id)) + 1
            setStaffList([...staffList, {
                id: newId,
                name: newStaff.name,
                role: newStaff.role,
                status: 'active',
                lastLogin: 'Henüz giriş yapmadı'
            }])
            setNewStaff({ name: '', role: '', username: '', password: '' })
            setShowAddForm(false)
        }
    }

    const toggleStaffStatus = (id: number) => {
        setStaffList(staffList.map(staff =>
            staff.id === id
                ? { ...staff, status: staff.status === 'active' ? 'inactive' : 'active' }
                : staff
        ))
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Personel Hesapları</h2>
                    <p className="text-gray-600">Personel hesaplarını yönetin ve roller atayın</p>
                </div>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
                >
                    + Yeni Personel
                </button>
            </div>

            {/* Add Staff Form */}
            {showAddForm && (
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Yeni Personel Ekle</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad</label>
                            <input
                                type="text"
                                value={newStaff.name}
                                onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="Personel adı"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Rol</label>
                            <select
                                value={newStaff.role}
                                onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                                <option value="">Rol seçin</option>
                                {roles.map(role => (
                                    <option key={role} value={role}>{role}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Kullanıcı Adı</label>
                            <input
                                type="text"
                                value={newStaff.username}
                                onChange={(e) => setNewStaff({ ...newStaff, username: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="Giriş kullanıcı adı"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Şifre</label>
                            <input
                                type="password"
                                value={newStaff.password}
                                onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="Giriş şifresi"
                            />
                        </div>
                    </div>
                    <div className="flex space-x-3 mt-4">
                        <button
                            onClick={handleAddStaff}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                        >
                            Personel Ekle
                        </button>
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                            İptal
                        </button>
                    </div>
                </div>
            )}

            {/* Staff List */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Personel Listesi</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Personel</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Son Giriş</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {staffList.map((staff) => (
                                <tr key={staff.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                                                <span className="text-white text-sm font-medium">
                                                    {staff.name.split(' ').map(n => n[0]).join('')}
                                                </span>
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">{staff.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                            {staff.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${staff.status === 'active'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-red-100 text-red-800'
                                            }`}>
                                            {staff.status === 'active' ? 'Aktif' : 'Pasif'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {staff.lastLogin}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button
                                            onClick={() => toggleStaffStatus(staff.id)}
                                            className={`mr-3 ${staff.status === 'active'
                                                ? 'text-red-600 hover:text-red-900'
                                                : 'text-green-600 hover:text-green-900'
                                                }`}
                                        >
                                            {staff.status === 'active' ? 'Pasifleştir' : 'Aktifleştir'}
                                        </button>
                                        <button className="text-purple-600 hover:text-purple-900">
                                            Düzenle
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

// Activity Tracking Module
const ActivityTrackingModule: React.FC = () => {
    const activities = [
        { id: 1, user: 'Ahmet Yılmaz', action: 'Sipariş aldı', table: 'Masa 5', time: '14:30', type: 'order' },
        { id: 2, user: 'Fatma Demir', action: 'Yemek hazırladı', item: 'Adana Kebap', time: '14:25', type: 'kitchen' },
        { id: 3, user: 'Ayşe Öz', action: 'Stok güncelledi', item: 'Domates', time: '14:20', type: 'stock' },
        { id: 4, user: 'Mehmet Kaya', action: 'Ödeme aldı', amount: '₺125', time: '14:15', type: 'payment' },
        { id: 5, user: 'Ahmet Yılmaz', action: 'Masa temizledi', table: 'Masa 3', time: '14:10', type: 'cleaning' }
    ]

    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'order': return '📝'
            case 'kitchen': return '👨‍🍳'
            case 'stock': return '📦'
            case 'payment': return '💰'
            case 'cleaning': return '🧹'
            default: return '📋'
        }
    }

    const getActivityColor = (type: string) => {
        switch (type) {
            case 'order': return 'bg-blue-100 text-blue-800'
            case 'kitchen': return 'bg-orange-100 text-orange-800'
            case 'stock': return 'bg-purple-100 text-purple-800'
            case 'payment': return 'bg-green-100 text-green-800'
            case 'cleaning': return 'bg-gray-100 text-gray-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Aktivite Takibi</h2>
                <p className="text-gray-600">Personel aktivitelerini real-time takip edin</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Bugünkü Aktivite</p>
                            <p className="text-2xl font-bold text-gray-900">47</p>
                        </div>
                        <Activity className="w-8 h-8 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Aktif Personel</p>
                            <p className="text-2xl font-bold text-gray-900">8</p>
                        </div>
                        <Users className="w-8 h-8 text-green-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Ortalama Süre</p>
                            <p className="text-2xl font-bold text-gray-900">12dk</p>
                        </div>
                        <BarChart3 className="w-8 h-8 text-orange-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Verimlilik</p>
                            <p className="text-2xl font-bold text-gray-900">94%</p>
                        </div>
                        <CheckSquare className="w-8 h-8 text-purple-500" />
                    </div>
                </div>
            </div>

            {/* Activity Feed */}
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Son Aktiviteler</h3>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {activities.map((activity) => (
                            <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                <div className="text-2xl">
                                    {getActivityIcon(activity.type)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2">
                                        <span className="font-medium text-gray-900">{activity.user}</span>
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getActivityColor(activity.type)}`}>
                                            {activity.action}
                                        </span>
                                    </div>
                                    <div className="text-sm text-gray-600 mt-1">
                                        {activity.table && `${activity.table} • `}
                                        {activity.item && `${activity.item} • `}
                                        {activity.amount && `${activity.amount} • `}
                                        {activity.time}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

// Task Management Module
const TaskManagementModule: React.FC = () => {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Masa düzenlemesi', assignee: 'Ahmet Yılmaz', priority: 'high', status: 'pending', dueDate: '15:00' },
        { id: 2, title: 'Stok sayımı', assignee: 'Ayşe Öz', priority: 'medium', status: 'in-progress', dueDate: '16:30' },
        { id: 3, title: 'Mutfak temizliği', assignee: 'Fatma Demir', priority: 'low', status: 'completed', dueDate: '14:00' },
        { id: 4, title: 'Kasa sayımı', assignee: 'Mehmet Kaya', priority: 'high', status: 'pending', dueDate: '17:00' }
    ])

    const [showAddForm, setShowAddForm] = useState(false)
    const [newTask, setNewTask] = useState({ title: '', assignee: '', priority: 'medium', dueDate: '' })

    const staff = ['Ahmet Yılmaz', 'Fatma Demir', 'Mehmet Kaya', 'Ayşe Öz']

    const handleAddTask = () => {
        if (newTask.title && newTask.assignee && newTask.dueDate) {
            const newId = Math.max(...tasks.map(t => t.id)) + 1
            setTasks([...tasks, {
                id: newId,
                title: newTask.title,
                assignee: newTask.assignee,
                priority: newTask.priority,
                status: 'pending',
                dueDate: newTask.dueDate
            }])
            setNewTask({ title: '', assignee: '', priority: 'medium', dueDate: '' })
            setShowAddForm(false)
        }
    }

    const updateTaskStatus = (id: number, status: string) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, status } : task
        ))
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800'
            case 'medium': return 'bg-yellow-100 text-yellow-800'
            case 'low': return 'bg-green-100 text-green-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800'
            case 'in-progress': return 'bg-blue-100 text-blue-800'
            case 'pending': return 'bg-gray-100 text-gray-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Görev Yönetimi</h2>
                    <p className="text-gray-600">Personele görev atayın ve takip edin</p>
                </div>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                    + Yeni Görev
                </button>
            </div>

            {/* Add Task Form */}
            {showAddForm && (
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Yeni Görev Oluştur</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Görev Başlığı</label>
                            <input
                                type="text"
                                value={newTask.title}
                                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="Görev açıklaması"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Atanan Personel</label>
                            <select
                                value={newTask.assignee}
                                onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="">Personel seçin</option>
                                {staff.map(person => (
                                    <option key={person} value={person}>{person}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Öncelik</label>
                            <select
                                value={newTask.priority}
                                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="low">Düşük</option>
                                <option value="medium">Orta</option>
                                <option value="high">Yüksek</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Termin Saati</label>
                            <input
                                type="time"
                                value={newTask.dueDate}
                                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <div className="flex space-x-3 mt-4">
                        <button
                            onClick={handleAddTask}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                        >
                            Görev Oluştur
                        </button>
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                            İptal
                        </button>
                    </div>
                </div>
            )}

            {/* Task Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Toplam Görev</p>
                            <p className="text-2xl font-bold text-gray-900">{tasks.length}</p>
                        </div>
                        <CheckSquare className="w-8 h-8 text-gray-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Bekleyen</p>
                            <p className="text-2xl font-bold text-gray-900">{tasks.filter(t => t.status === 'pending').length}</p>
                        </div>
                        <CheckSquare className="w-8 h-8 text-yellow-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Devam Eden</p>
                            <p className="text-2xl font-bold text-gray-900">{tasks.filter(t => t.status === 'in-progress').length}</p>
                        </div>
                        <CheckSquare className="w-8 h-8 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tamamlanan</p>
                            <p className="text-2xl font-bold text-gray-900">{tasks.filter(t => t.status === 'completed').length}</p>
                        </div>
                        <CheckSquare className="w-8 h-8 text-green-500" />
                    </div>
                </div>
            </div>

            {/* Task List */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Görev Listesi</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Görev</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Atanan</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Öncelik</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Termin</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {tasks.map((task) => (
                                <tr key={task.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{task.title}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{task.assignee}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                                            {task.priority === 'high' ? 'Yüksek' : task.priority === 'medium' ? 'Orta' : 'Düşük'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                                            {task.status === 'completed' ? 'Tamamlandı' : task.status === 'in-progress' ? 'Devam Ediyor' : 'Bekliyor'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {task.dueDate}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        {task.status !== 'completed' && (
                                            <button
                                                onClick={() => updateTaskStatus(task.id, task.status === 'pending' ? 'in-progress' : 'completed')}
                                                className="text-green-600 hover:text-green-900 mr-3"
                                            >
                                                {task.status === 'pending' ? 'Başlat' : 'Tamamla'}
                                            </button>
                                        )}
                                        <button className="text-purple-600 hover:text-purple-900">
                                            Düzenle
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

// General Statistics Module
const GeneralStatisticsModule: React.FC = () => {
    const stats = {
        daily: {
            orders: 47,
            revenue: 2850,
            customers: 38,
            avgOrderValue: 75
        },
        weekly: {
            orders: 312,
            revenue: 18750,
            customers: 245,
            avgOrderValue: 76
        },
        monthly: {
            orders: 1248,
            revenue: 89600,
            customers: 892,
            avgOrderValue: 72
        }
    }

    const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily')

    const currentStats = stats[selectedPeriod]

    const performanceData = [
        { name: 'Ahmet Yılmaz', role: 'Garson', orders: 12, revenue: 890, rating: 4.8 },
        { name: 'Fatma Demir', role: 'Mutfak', dishes: 28, avgTime: '12dk', rating: 4.9 },
        { name: 'Ayşe Öz', role: 'Stok', updates: 15, accuracy: '98%', rating: 4.7 },
        { name: 'Mehmet Kaya', role: 'Muhasebe', transactions: 23, accuracy: '100%', rating: 4.6 }
    ]

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Genel İstatistikler</h2>
                    <p className="text-gray-600">Performans analizi ve raporlar</p>
                </div>
                <div className="flex space-x-2">
                    {(['daily', 'weekly', 'monthly'] as const).map((period) => (
                        <button
                            key={period}
                            onClick={() => setSelectedPeriod(period)}
                            className={`px-4 py-2 rounded-lg transition-colors ${selectedPeriod === period
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            {period === 'daily' ? 'Günlük' : period === 'weekly' ? 'Haftalık' : 'Aylık'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Toplam Sipariş</p>
                            <p className="text-2xl font-bold text-gray-900">{currentStats.orders}</p>
                            <p className="text-xs text-green-600">+12% önceki döneme göre</p>
                        </div>
                        <CheckSquare className="w-8 h-8 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Toplam Ciro</p>
                            <p className="text-2xl font-bold text-gray-900">₺{currentStats.revenue.toLocaleString()}</p>
                            <p className="text-xs text-green-600">+8% önceki döneme göre</p>
                        </div>
                        <BarChart3 className="w-8 h-8 text-green-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Müşteri Sayısı</p>
                            <p className="text-2xl font-bold text-gray-900">{currentStats.customers}</p>
                            <p className="text-xs text-green-600">+15% önceki döneme göre</p>
                        </div>
                        <Users className="w-8 h-8 text-purple-500" />
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Ortalama Sipariş</p>
                            <p className="text-2xl font-bold text-gray-900">₺{currentStats.avgOrderValue}</p>
                            <p className="text-xs text-red-600">-3% önceki döneme göre</p>
                        </div>
                        <Activity className="w-8 h-8 text-orange-500" />
                    </div>
                </div>
            </div>

            {/* Performance Table */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Personel Performansı</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Personel</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performans</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Değerlendirme</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {performanceData.map((person, index) => (
                                <tr key={index}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                                                <span className="text-white text-sm font-medium">
                                                    {person.name.split(' ').map(n => n[0]).join('')}
                                                </span>
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">{person.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                            {person.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {person.role === 'Garson' && `${person.orders} sipariş • ₺${person.revenue}`}
                                        {person.role === 'Mutfak' && `${person.dishes} yemek • ${person.avgTime} ort.`}
                                        {person.role === 'Stok' && `${person.updates} güncelleme • ${person.accuracy} doğruluk`}
                                        {person.role === 'Muhasebe' && `${person.transactions} işlem • ${person.accuracy} doğruluk`}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <span className="text-yellow-400">★</span>
                                            <span className="ml-1 text-sm text-gray-900">{person.rating}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Charts Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Günlük Satış Trendi</h3>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-500">Grafik yakında eklenecek</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Kategori Dağılımı</h3>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                            <Activity className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-500">Grafik yakında eklenecek</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ManagerPanel