import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { LogOut, User } from 'lucide-react'
import BranchSwitcher from './BranchSwitcher'
import BackButton from './BackButton'

interface DashboardLayoutProps {
    children: React.ReactNode
    title?: string
    showBranchSwitcher?: boolean
    backTo?: string
    backLabel?: string
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
    children,
    title,
    showBranchSwitcher = true,
    backTo,
    backLabel = 'Geri'
}) => {
    const navigate = useNavigate()
    const location = useLocation()
    const [currentBranch, setCurrentBranch] = useState<any>(null)
    const [availableBranches, setAvailableBranches] = useState<any[]>([])
    const [staffName, setStaffName] = useState<string>('')

    useEffect(() => {
        // Get staff data from localStorage
        const staffData = JSON.parse(localStorage.getItem('currentStaff') || 'null')
        if (staffData) {
            setStaffName(staffData.fullName || 'Personel')
            if (staffData.authorizedBranches) {
                setAvailableBranches(staffData.authorizedBranches)

                // Get current branch from URL or use last selected
                const urlParams = new URLSearchParams(location.search)
                const branchId = urlParams.get('branchId') || staffData.lastSelectedBranch

                if (branchId) {
                    const branch = staffData.authorizedBranches.find((b: any) => b.branchId === branchId)
                    if (branch) {
                        setCurrentBranch(branch)
                    }
                }
            }
        }
    }, [location])

    const handleBranchChange = async (branch: any) => {
        setCurrentBranch(branch)

        // Update last selected branch in backend
        const staffData = JSON.parse(localStorage.getItem('currentStaff') || 'null')
        if (staffData) {
            try {
                const API_BASE = window.location.hostname === 'localhost'
                    ? 'http://localhost:5000/api'
                    : `http://${window.location.hostname}:5000/api`

                await fetch(`${API_BASE}/auth/select-branch`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        staffId: staffData.id,
                        branchId: branch.branchId
                    }),
                })

                // Update localStorage
                const updatedStaffData = { ...staffData, lastSelectedBranch: branch.branchId }
                localStorage.setItem('currentStaff', JSON.stringify(updatedStaffData))

                // Trigger page refresh to load new branch data
                window.location.reload()
            } catch (error) {
                console.error('Branch change error:', error)
            }
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('currentStaff')
        navigate('/branch-selection')
    }

    const handleBack = () => {
        if (backTo) {
            navigate(backTo)
        } else {
            // Smart back navigation
            const currentPath = location.pathname
            if (currentPath.includes('/garson') || currentPath.includes('/mutfak') ||
                currentPath.includes('/muhasebe') || currentPath.includes('/stok') ||
                currentPath.includes('/denetim') || currentPath.includes('/ik')) {
                navigate('/role-selection' + location.search)
            } else {
                navigate(-1)
            }
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <BackButton onClick={handleBack} variant="minimal" label={backLabel} />

                            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                                <User className="w-4 h-4 text-white" />
                            </div>

                            <div className="hidden sm:block">
                                <h1 className="text-lg font-semibold text-gray-900">
                                    {title || 'Dashboard'}
                                </h1>
                                <p className="text-sm text-gray-500">
                                    {staffName} • {currentBranch?.branchName || 'Şube Seçin'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            {showBranchSwitcher && (
                                <BranchSwitcher
                                    currentBranch={currentBranch}
                                    availableBranches={availableBranches}
                                    onBranchChange={handleBranchChange}
                                    className="hidden sm:block"
                                />
                            )}

                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-gray-50"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="hidden sm:inline">Çıkış</span>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Info & Branch Switcher */}
                    <div className="sm:hidden pb-3 space-y-2">
                        <div className="text-sm">
                            <span className="font-medium text-gray-900">{title || 'Dashboard'}</span>
                            <span className="text-gray-500 ml-2">• {staffName}</span>
                        </div>

                        {showBranchSwitcher && (
                            <BranchSwitcher
                                currentBranch={currentBranch}
                                availableBranches={availableBranches}
                                onBranchChange={handleBranchChange}
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {children}
            </main>
        </div>
    )
}

export default DashboardLayout