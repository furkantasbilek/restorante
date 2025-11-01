import React, { useState, useEffect } from 'react'
import { Users, Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react'

interface Staff {
    id: string
    staffNumber: string
    fullName: string
    email: string
    phone: string
    isActive: boolean
    branchId: string
    branchName: string
    roles: string[]
    createdAt: string
    lastLogin: string | null
}

const StaffManagement: React.FC = () => {
    const [staffList, setStaffList] = useState<Staff[]>([])
    const [showAddForm, setShowAddForm] = useState(false)
    const [editingStaff, setEditingStaff] = useState<Staff | null>(null)
    const [loading, setLoading] = useState(false)
    const [newStaff, setNewStaff] = useState({
        fullName: '',
        email: '',
        phone: '',
        staffNumber: '',
        password: '',
        selectedBranches: [] as string[],
        roles: [] as string[]
    })

    const roles = ['garson', 'mutfak', 'muhasebe', 'stok', 'denetim', 'ik']
    const roleNames: Record<string, string> = {
        'garson': 'Garson',
        'mutfak': 'Mutfak',
        'muhasebe': 'Muhasebe',
        'stok': 'Stok',
        'denetim': 'Denetim',
        'ik': 'İK'
    }
    const branches = [
        { id: 'branch-1', name: 'Ana Şube' },
        { id: 'branch-2', name: 'Kadıköy Şubesi' }
    ]

    const getApiBase = () => {
        return window.location.hostname === 'localhost'
            ? 'http://localhost:5000/api'
            : `http://${window.location.hostname}:5000/api`
    }

    // Fetch staff list
    const fetchStaff = async () => {
        setLoading(true)
        try {
            const response = await fetch(`${getApiBase()}/staff`)
            const data = await response.json()

            if (data.status === 'success' && Array.isArray(data.data)) {
                setStaffList(data.data)
            } else {
                console.error('Invalid staff data:', data)
                setStaffList([])
            }
        } catch (error) {
            console.error('Staff fetch error:', error)
            setStaffList([])
        } finally {
            setLoading(false)
        }
    }

    // Load staff on component mount
    useEffect(() => {
        fetchStaff()
    }, [])

    const handleAddStaff = async () => {
        if (!newStaff.fullName || !newStaff.staffNumber || !newStaff.password || newStaff.selectedBranches.length === 0 || newStaff.roles.length === 0) {
            alert('Lütfen tüm alanları doldurun ve en az bir şube seçin')
            return
        }

        setLoading(true)
        try {
            const response = await fetch(`${getApiBase()}/staff`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...newStaff,
                    branchIds: newStaff.selectedBranches // Backend için
                }),
            })

            const data = await response.json()

            if (data.status === 'success') {
                setNewStaff({ fullName: '', email: '', phone: '', staffNumber: '', password: '', branchId: 'branch-1', roles: [] })
                setShowAddForm(false)
                fetchStaff() // Refresh list
                alert('Personel başarıyla eklendi!')
            } else {
                alert(data.message || 'Personel eklenirken hata oluştu')
            }
        } catch (error) {
            console.error('Add staff error:', error)
            alert('Bağlantı hatası')
        } finally {
            setLoading(false)
        }
    }

    const handleUpdateStaff = async () => {
        if (!editingStaff) return

        setLoading(true)
        try {
            const response = await fetch(`${getApiBase()}/staff/${editingStaff.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editingStaff),
            })

            const data = await response.json()

            if (data.status === 'success') {
                setEditingStaff(null)
                fetchStaff() // Refresh list
                alert('Personel başarıyla güncellendi!')
            } else {
                alert(data.message || 'Personel güncellenirken hata oluştu')
            }
        } catch (error) {
            console.error('Update staff error:', error)
            alert('Bağlantı hatası')
        } finally {
            setLoading(false)
        }
    }

    const toggleStaffStatus = async (staff: Staff) => {
        setLoading(true)
        try {
            const response = await fetch(`${getApiBase()}/staff/${staff.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...staff, isActive: !staff.isActive }),
            })

            const data = await response.json()

            if (data.status === 'success') {
                fetchStaff() // Refresh list
            } else {
                alert(data.message || 'Durum değiştirilirken hata oluştu')
            }
        } catch (error) {
            console.error('Toggle status error:', error)
            alert('Bağlantı hatası')
        } finally {
            setLoading(false)
        }
    }

    const handleRoleToggle = (role: string) => {
        if (showAddForm) {
            setNewStaff(prev => ({
                ...prev,
                roles: prev.roles.includes(role)
                    ? prev.roles.filter(r => r !== role)
                    : [...prev.roles, role]
            }))
        } else if (editingStaff) {
            setEditingStaff(prev => ({
                ...prev,
                roles: prev.roles.includes(role)
                    ? prev.roles.filter(r => r !== role)
                    : [...prev.roles, role]
            }))
        }
    }

    const formatLastLogin = (lastLogin: string | null) => {
        if (!lastLogin) return 'Henüz giriş yapmadı'

        const now = new Date()
        const loginDate = new Date(lastLogin)
        const diffMs = now.getTime() - loginDate.getTime()
        const diffMins = Math.floor(diffMs / (1000 * 60))
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

        if (diffMins < 60) return `${diffMins} dk önce`
        if (diffHours < 24) return `${diffHours} saat önce`
        return `${diffDays} gün önce`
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
                    disabled={loading}
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 flex items-center space-x-2"
                >
                    <Plus className="w-4 h-4" />
                    <span>Yeni Personel</span>
                </button>
            </div>

            {/* Add Staff Form */}
            {showAddForm && (
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Yeni Personel Ekle</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad *</label>
                            <input
                                type="text"
                                value={newStaff.fullName}
                                onChange={(e) => setNewStaff({ ...newStaff, fullName: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="Personel adı"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Yetkili Şubeler *</label>
                            <div className="space-y-2">
                                {branches.map(branch => (
                                    <label key={branch.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={newStaff.selectedBranches.includes(branch.id)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setNewStaff({
                                                        ...newStaff,
                                                        selectedBranches: [...newStaff.selectedBranches, branch.id]
                                                    })
                                                } else {
                                                    setNewStaff({
                                                        ...newStaff,
                                                        selectedBranches: newStaff.selectedBranches.filter(id => id !== branch.id)
                                                    })
                                                }
                                            }}
                                            className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                                        />
                                        <div className="flex items-center space-x-2">
                                            <span className="font-medium text-gray-900">{branch.name}</span>
                                            <span className="text-sm text-gray-500">
                                                {branch.id === 'branch-1' ? 'Taksim' : 'Kadıköy'}
                                            </span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Personel No *</label>
                            <input
                                type="text"
                                value={newStaff.staffNumber}
                                onChange={(e) => setNewStaff({ ...newStaff, staffNumber: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="001, 002, vb."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Şifre *</label>
                            <input
                                type="password"
                                value={newStaff.password}
                                onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="Giriş şifresi"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
                            <input
                                type="email"
                                value={newStaff.email}
                                onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="email@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                            <input
                                type="tel"
                                value={newStaff.phone}
                                onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="+90 555 000 0000"
                            />
                        </div>
                    </div>

                    {/* Roles */}
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Roller *</label>
                        <div className="flex flex-wrap gap-2">
                            {roles.map(role => (
                                <button
                                    key={role}
                                    type="button"
                                    onClick={() => handleRoleToggle(role)}
                                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${newStaff.roles.includes(role)
                                        ? 'bg-purple-500 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    {roleNames[role]}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex space-x-3 mt-6">
                        <button
                            onClick={handleAddStaff}
                            disabled={loading}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Ekleniyor...' : 'Personel Ekle'}
                        </button>
                        <button
                            onClick={() => {
                                setShowAddForm(false)
                                setNewStaff({ fullName: '', email: '', phone: '', staffNumber: '', password: '', branchId: 'branch-1', roles: [] })
                            }}
                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                            İptal
                        </button>
                    </div>
                </div>
            )}

            {/* Edit Staff Form */}
            {editingStaff && (
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Personel Düzenle</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad</label>
                            <input
                                type="text"
                                value={editingStaff.fullName}
                                onChange={(e) => setEditingStaff({ ...editingStaff, fullName: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Şube</label>
                            <select
                                value={editingStaff.branchId}
                                onChange={(e) => setEditingStaff({ ...editingStaff, branchId: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                                {branches.map(branch => (
                                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
                            <input
                                type="email"
                                value={editingStaff.email}
                                onChange={(e) => setEditingStaff({ ...editingStaff, email: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                            <input
                                type="tel"
                                value={editingStaff.phone}
                                onChange={(e) => setEditingStaff({ ...editingStaff, phone: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Roles */}
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Roller</label>
                        <div className="flex flex-wrap gap-2">
                            {roles.map(role => (
                                <button
                                    key={role}
                                    type="button"
                                    onClick={() => handleRoleToggle(role)}
                                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${editingStaff.roles.includes(role)
                                        ? 'bg-purple-500 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    {roleNames[role]}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex space-x-3 mt-6">
                        <button
                            onClick={handleUpdateStaff}
                            disabled={loading}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Güncelleniyor...' : 'Güncelle'}
                        </button>
                        <button
                            onClick={() => setEditingStaff(null)}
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
                    <h3 className="text-lg font-semibold text-gray-900">Personel Listesi ({staffList.length})</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Personel</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Şube</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Roller</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Son Giriş</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                                        Yükleniyor...
                                    </td>
                                </tr>
                            ) : staffList.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                                        Henüz personel eklenmemiş
                                    </td>
                                </tr>
                            ) : (
                                (staffList || []).map((staff) => (
                                    <tr key={staff.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-sm font-medium">
                                                        {staff.fullName.split(' ').map(n => n[0]).join('')}
                                                    </span>
                                                </div>
                                                <div className="ml-3">
                                                    <div className="text-sm font-medium text-gray-900">{staff.fullName}</div>
                                                    <div className="text-sm text-gray-500">#{staff.staffNumber}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                                {staff.branchName}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-wrap gap-1">
                                                {(staff.roles || []).map(role => (
                                                    <span key={role} className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                                                        {roleNames[role]}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${staff.isActive
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                                }`}>
                                                {staff.isActive ? 'Aktif' : 'Pasif'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {formatLastLogin(staff.lastLogin)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => setEditingStaff(staff)}
                                                    className="text-blue-600 hover:text-blue-900"
                                                    title="Düzenle"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => toggleStaffStatus(staff)}
                                                    className={staff.isActive ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'}
                                                    title={staff.isActive ? 'Pasifleştir' : 'Aktifleştir'}
                                                >
                                                    {staff.isActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default StaffManagement