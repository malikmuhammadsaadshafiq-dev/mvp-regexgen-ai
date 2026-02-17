'use client'

import { X, CheckCircle, AlertCircle } from 'lucide-react'
import { useEffect } from 'react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border ${
        type === 'error' 
          ? 'bg-[var(--color-error)]/10 border-[var(--color-error)]/20 text-[var(--color-error)]' 
          : 'bg-[var(--color-success)]/10 border-[var(--color-success)]/20 text-[var(--color-success)]'
      }`}>
        {type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
        <span className="text-sm font-medium">{message}</span>
        <button 
          onClick={onClose}
          className="ml-2 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}