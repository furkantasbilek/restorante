import React from 'react'
import { LucideIcon } from 'lucide-react'

interface ModuleCardProps {
    title: string
    description: string
    status: 'active' | 'coming-soon'
    icon: LucideIcon
    onClick?: () => void
}

const ModuleCard: React.FC<ModuleCardProps> = ({
    title,
    description,
    status,
    icon: Icon,
    onClick
}) => {
    const isActive = status === 'active'

    return (
        <div
            className={`
        relative p-6 rounded-xl border-2 transition-all duration-200
        ${isActive
                    ? 'border-primary-200 bg-white hover:border-primary-300 hover:shadow-lg cursor-pointer'
                    : 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-75'
                }
      `}
            onClick={isActive ? onClick : undefined}
        >
            {/* Coming Soon Badge */}
            {!isActive && (
                <div className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    ÇOK YAKINDA
                </div>
            )}

            {/* Icon */}
            <div className={`
        w-12 h-12 rounded-lg flex items-center justify-center mb-4
        ${isActive ? 'bg-primary-100 text-primary-600' : 'bg-gray-200 text-gray-400'}
      `}>
                <Icon className="w-6 h-6" />
            </div>

            {/* Content */}
            <div>
                <h3 className={`
          text-lg font-semibold mb-2
          ${isActive ? 'text-gray-900' : 'text-gray-500'}
        `}>
                    {title}
                </h3>

                <p className={`
          text-sm leading-relaxed
          ${isActive ? 'text-gray-600' : 'text-gray-400'}
        `}>
                    {description}
                </p>
            </div>

            {/* Action Indicator */}
            {isActive && (
                <div className="mt-4 flex items-center text-primary-600 text-sm font-medium">
                    <span>Modülü Aç</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            )}
        </div>
    )
}

export default ModuleCard