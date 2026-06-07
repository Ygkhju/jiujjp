'use client'
import { useState } from 'react'
import { CheckCircle, XCircle, Info } from 'lucide-react'

type Props = {
  msg?: string
  type?: 'success' | 'error' | 'info'
  onClose?: () => void
}

// Global toast store (simple approach without extra libs)
let _setToast: ((t: Props | null) => void) | null = null

export function showToast(msg: string, type: Props['type'] = 'success') {
  _setToast?.({ msg, type })
  setTimeout(() => _setToast?.(null), 3200)
}

export function Toast() {
  const [toast, setToast] = useState<Props | null>(null)
  _setToast = setToast

  if (!toast) return null

  const icons = {
    success: <CheckCircle size={18} className="text-emerald-400" />,
    error:   <XCircle    size={18} className="text-red-400" />,
    info:    <Info       size={18} className="text-savora-orange" />,
  }

  return (
    <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 toast">
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 shadow-2xl">
        {icons[toast.type || 'success']}
        <span className="text-sm font-medium">{toast.msg}</span>
      </div>
    </div>
  )
}
