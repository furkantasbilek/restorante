import React, { useState, useEffect } from 'react'
import { Building2, ChevronDown, Check } from 'lucide-react'

interface Branch {
    branchId: string
    branchName: string
    roles: string[]
}

interface BranchSwitcherProps {
    currentBranch?: Branch
    availableBranches: Branch[]
    onBranchChange: (branch: Branch) => void
    className?: string
}

const BranchSwitcher: React.FC<BranchSwitcherProps> = ({
    currentBranch,
    availableBranches,
    onBranchChange,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false)

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement
            if (!target.closest('.branch-switcher')) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    if (!availableBranches || availableBranches.length <= 1) {
        return null // Don't show if only one branch
    }

    return (
        <div className={`branch-switcher relative ${className}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors min-w-[140px] sm:min-w-[160px]"
            >
                <Building2 className="w-4 h-4 text-gray-500" />
                <span className="truncate">
                    {currentBranch?.branchName || 'Şube Seç'}
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                    {availableBranches.map((branch) => (
                        <button
                            key={branch.branchId}
                            onClick={() => {
                                onBranchChange(branch)
                                setIsOpen(false)
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 text-sm text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors"
                        >
                            <div className="flex items-center space-x-2">
                                <Building2 className="w-4 h-4 text-gray-400" />
                                <div>
                                    <div className="font-medium text-gray-900">
                                        {branch.branchName}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        {branch.roles.length} rol
                                    </div>
                                </div>
                            </div>
                            {currentBranch?.branchId === branch.branchId && (
                                <Check className="w-4 h-4 text-blue-500" />
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default BranchSwitcher