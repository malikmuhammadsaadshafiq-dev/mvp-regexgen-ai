'use client'

import { Trash2, Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface PatternCardProps {
  id: string
  name: string
  description: string
  pattern: string
  category: string
  createdAt: string
  onDelete: (id: string) => void
  onClick: () => void
}

export function PatternCard({ id, name, description, pattern, category, createdAt, onDelete, onClick }: PatternCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard.writeText(pattern)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(id)
  }

  return (
    <div 
      onClick={onClick}
      className="group bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-4 hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] transition-all duration-150 cursor-pointer animate-fade-in"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-medium text-sm text-[var(--text-primary)] truncate pr-2">{name}</h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCopy}
            className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            title="Copy pattern"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--color-error)] transition-colors"
            title="Delete pattern"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <p className="text-xs text-[var(--text-secondary)] mb-3 line-clamp-2 leading-relaxed">{description}</p>
      <code className="text-xs font-mono text-[var(--accent)] bg-[var(--bg-base)]/50 px-2 py-1.5 rounded block truncate border border-[var(--border-default)]">
        {pattern}
      </code>
      <div className="mt-3 flex items-center justify-between text-xs text-[var(--text-tertiary)]">
        <span className="px-2 py-0.5 bg-[var(--bg-base)]/30 rounded text-[var(--text-secondary)]">{category}</span>
        <span>{createdAt}</span>
      </div>
    </div>
  )
}