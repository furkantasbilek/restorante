import React from 'react'
import { ArrowLeft } from 'lucide-react'

interface BackButtonProps {
    onClick: () => void
    label?: string
    className?: string
    variant?: 'default' | 'minimal'
}

const BackButton: React.FC<BackButtonProps> = ({
    onClick,
    label = 'Geri',
    className = '',
    variant = 'default'
}) => {
    if (variant === 'minimal') {
        return (
            <button
                onClick={onClick}
                className={`inline-flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-100 ${className}`}
                aria-label={label}
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">{label}</span>
            </button>
        )
    }

    return (
        <button
            onClick={onClick}
            className={`inline-flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-50 ${className}`}
        >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">{label}</span>
        </button>
    )
}

export default BackButton