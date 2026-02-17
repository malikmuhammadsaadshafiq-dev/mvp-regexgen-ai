'use client'

import { useState, useEffect } from 'react'
import { askAI } from '@/lib/ai'
import { PatternCard } from '@/components/PatternCard'
import { Toast } from '@/components/Toast'
import { Skeleton } from '@/components/Skeleton'
import { 
  Sparkles, 
  Play, 
  Save, 
  Trash2, 
  Search, 
  Settings, 
  LayoutDashboard, 
  Home,
  Download,
  Moon,
  Sun,
  Regex,
  Terminal
} from 'lucide-react'

interface RegexItem {
  id: string
  name: string
  description: string
  pattern: string
  explanation: string
  testText: string
  category: string
  createdAt: string
  matches: number
}

export default function RegexGenApp() {
  const [activeTab, setActiveTab] = useState('home')
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  
  const [items, setItems] = useState<RegexItem[]>([
    {
      id: '1',
      name: 'Corporate Email Filter',
      description: 'Validates professional email addresses while excluding temporary domains and Yahoo for enterprise environments requiring corporate email verification.',
      pattern: '^[a-zA-Z0-9._%+-]+@(?!yahoo\\.)[a-zA-Z0-9.-]+\\.[a-zA-Z]{2}$',
      explanation: 'Uses negative lookahead to exclude Yahoo domains while maintaining standard email format validation.',
      testText: 'john.doe@company.com\nuser@yahoo.com\nsarah@startup.io',
      category: 'Validation',
      createdAt: '2024-03-15',
      matches: 2
    },
    {
      id: '2',
      name: 'US Phone Number Parser',
      description: 'Extracts US phone numbers in various formats including country code, parentheses, and dash separators for contact form validation.',
      pattern: '\\+?1?\\s*[-.]?\\(?([0-9]{3})\\)?\\s*[-.]?([0-9]{3})\\s*[-.]?([0-9]{4})',
      explanation: 'Captures area code and number with optional country code, handling multiple formatting variations.',
      testText: 'Call us at (555) 123-4567 or +1 555.987.6543',
      category: 'Parser',
      createdAt: '2024-03-14',
      matches: 2
    },
    {
      id: '3',
      name: 'IPv4 Address Validator',
      description: 'Strict validation for IPv4 addresses with octet range checking (0-255) ensuring no invalid IP addresses pass through network configuration forms.',
      pattern: '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$',
      explanation: 'Validates each octet is between 0-255 using alternation groups for precise numeric range matching.',
      testText: '192.168.1.1\n256.1.1.1\n10.0.0.1',
      category: 'Network',
      createdAt: '2024-03-13',
      matches: 2
    },
    {
      id: '4',
      name: 'Credit Card Number',
      description: 'Matches major credit card formats with spaces or dashes, useful for payment form validation before Luhn algorithm verification.',
      pattern: '^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|6(?:011|5[0-9]{2})[0-9]{12})$',
      explanation: 'Matches Visa, MasterCard, Amex, Diners Club, and Discover patterns with optional formatting characters.',
      testText: '4111 1111 1111 1111\n5500-0000-0000-0004',
      category: 'Finance',
      createdAt: '2024-03-12',
      matches: 2
    },
    {
      id: '5',
      name: 'Secure Password Requirements',
      description: 'Enforces strong password policies requiring minimum 8 characters with at least one uppercase, lowercase, number, and special character.',
      pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8}$',
      explanation: 'Uses positive lookaheads to ensure character diversity requirements are met before length validation.',
      testText: 'Weak1\nStr0ng!Pass\nAnother1#',
      category: 'Security',
      createdAt: '2024-03-11',
      matches: 1
    },
    {
      id: '6',
      name: 'Hex Color Code',
      description: 'Matches CSS hex color codes in 3 or 6 digit format with optional hash prefix for color picker and theme validation tools.',
      pattern: '^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
      explanation: 'Validates hexadecimal color notation supporting both shorthand and full-length formats.',
      testText: '#FF5733\n#FFF\nInvalidColor',
      category: 'Design',
      createdAt: '2024-03-10',
      matches: 2
    },
    {
      id: '7',
      name: 'Username Validator',
      description: 'Alphanumeric usernames with underscores allowed, length between 3-20 characters for database-friendly user handles.',
      pattern: '^[a-zA-Z0-9_]{3,20}$',
      explanation: 'Simple character class ensuring no special characters that could cause SQL injection or URL issues.',
      testText: 'user_123\nab\nvalid_user_name',
      category: 'Validation',
      createdAt: '2024-03-09',
      matches: 2
    },
    {
      id: '8',
      name: 'Markdown Link Extractor',
      description: 'Extracts link text and URLs from Markdown format [text](url) for content migration and link checking scripts.',
      pattern: '\\[([^\\]]+)\\]\\(([^)]+)\\)',
      explanation: 'Captures link text and URL in separate groups using negated character classes.',
      testText: '[Google](https://google.com)\n[Example](http://example.org)',
      category: 'Parser',
      createdAt: '2024-03-08',
      matches: 2
    },
    {
      id: '9',
      name: 'UUID v4 Validator',
      description: 'Validates UUID version 4 format with standard 8-4-4-4-12 grouping used in distributed system identifiers.',
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      explanation: 'Validates UUID structure including version 4 indicator and variant bits.',
      testText: '550e8400-e29b-41d4-a716-446655440000\ninvalid-uuid',
      category: 'Validation',
      createdAt: '2024-03-07',
      matches: 1
    },
    {
      id: '10',
      name: 'Currency Amount (USD)',
      description: 'Matches US dollar amounts with optional thousands separators and decimal places for financial data extraction.',
      pattern: '^\\$?[0-9]{1,3}(?:,[0-9]{3})*(?:\\.[0-9]{2})?$',
      explanation: 'Handles formatted currency with comma separators and optional decimal cents.',
      testText: '$1,234.56\n1000\n$50.00',
      category: 'Finance',
      createdAt: '2024-03-06',
      matches: 3
    },
    {
      id: '11',
      name: 'Twitter Handle',
      description: 'Validates Twitter/X usernames starting with @, alphanumeric with underscores, 1-15 characters.',
      pattern: '^@[A-Za-z0-9_]{1,15}$',
      explanation: 'Simple validation for social media handles excluding special characters except underscore.',
      testText: '@user123\n@invalid_handle_too_long\n@ok',
      category: 'Social',
      createdAt: '2024-03-05',
      matches: 2
    },
    {
      id: '12',
      name: 'Date YYYY-MM-DD',
      description: 'ISO 8601 date format validation ensuring proper date structure for API data validation.',
      pattern: '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$',
      explanation: 'Validates year-month-day format with proper month and day range checking.',
      testText: '2024-03-15\n2024-13-01\n2024-02-30',
      category: 'Validation',
      createdAt: '2024-03-04',
      matches: 1
    }
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  
  const [description, setDescription] = useState('')
  const [generatedRegex, setGeneratedRegex] = useState('')
  const [regexExplanation, setRegexExplanation] = useState('')
  const [testText, setTestText] = useState('')
  const [matches, setMatches] = useState<Array<{text: string, index: number, groups: string[]}>>([])
  const [selectedPattern, setSelectedPattern] = useState<RegexItem | null>(null)
  
  const [userName, setUserName] = useState('Developer')
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('regexItems')
    const savedUser = localStorage.getItem('regexUserName')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load saved items')
      }
    }
    if (savedUser) setUserName(savedUser)
    setInitialLoading(false)
  }, [])

  useEffect(() => {
    if (!initialLoading) {
      localStorage.setItem('regexItems', JSON.stringify(items))
    }
  }, [items, initialLoading])

  useEffect(() => {
    localStorage.setItem('regexUserName', userName)
  }, [userName])

  const filteredItems = items
    .filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'category') return a.category.localeCompare(b.category)
      return 0
    })

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!description.trim()) {
      setToast({message: 'Please enter a description', type: 'error'})
      return
    }
    setLoading(true)
    try {
      const systemPrompt = 'You are a regex expert. Generate a JavaScript-compatible regular expression based on the user description. Respond with ONLY a JSON object in this exact format: {"pattern": "the-regex-pattern", "explanation": "brief explanation", "testText": "sample text to test"}'
      const result = await askAI(description, systemPrompt)
      const parsed = JSON.parse(result)
      setGeneratedRegex(parsed.pattern)
      setRegexExplanation(parsed.explanation)
      setTestText(parsed.testText || '')
      setMatches([])
      setToast({message: 'Regex generated successfully', type: 'success'})
    } catch (err) {
      setToast({message: 'Failed to generate regex. Please try again.', type: 'error'})
    } finally {
      setLoading(false)
    }
  }

  const handleSave = () => {
    if (!generatedRegex) {
      setToast({message: 'Generate a regex first', type: 'error'})
      return
    }
    const newItem: RegexItem = {
      id: Date.now().toString(),
      name: description.slice(0, 40) + (description.length > 40 ? '...' : ''),
      description,
      pattern: generatedRegex,
      explanation: regexExplanation,
      testText: testText || 'Sample text',
      category: 'Custom',
      createdAt: new Date().toISOString().split('T')[0],
      matches: matches.length
    }
    setItems([newItem, ...items])
    setToast({message: 'Pattern saved to library', type: 'success'})
  }

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    if (selectedPattern?.id === id) setSelectedPattern(null)
    setToast({message: 'Pattern deleted', type: 'success'})
  }

  const handleTest = () => {
    if (!generatedRegex || !testText) {
      setToast({message: 'Enter regex and test text', type: 'error'})
      return
    }
    try {
      const regex = new RegExp(generatedRegex, 'g')
      const results = []
      let match
      while ((match = regex.exec(testText)) !== null) {
        results.push({
          text: match[0],
          index: match.index,
          groups: match.slice(1)
        })
        if (match.index === regex.lastIndex) regex.lastIndex++
      }
      setMatches(results)
      if (results.length === 0) {
        setToast({message: 'No matches found', type: 'error'})
      }
    } catch (e) {
      setToast({message: 'Invalid regex pattern', type: 'error'})
    }
  }

  const handleLoadPattern = (item: RegexItem) => {
    setGeneratedRegex(item.pattern)
    setDescription(item.description)
    setRegexExplanation(item.explanation)
    setTestText(item.testText)
    setSelectedPattern(item)
    setMatches([])
    setActiveTab('home')
    setToast({message: `Loaded "${item.name}"`, type: 'success'})
  }

  const handleExport = () => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    setToast({message: 'JSON copied to clipboard', type: 'success'})
  }

  const handleClear = () => {
    setDescription('')
    setGeneratedRegex('')
    setRegexExplanation('')
    setTestText('')
    setMatches([])
    setSelectedPattern(null)
  }

  const totalPatterns = items.length
  const avgMatches = items.reduce((acc, item) => acc + (item.matches || 0), 0) / (items.length || 1)
  const categories = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const highlightMatches = (text: string, pattern: string) => {
    if (!pattern || matches.length === 0) return text
    try {
      const regex = new RegExp(pattern, 'g')
      const parts = text.split(regex)
      const result = []
      for (let i = 0; i < parts.length; i++) {
        result.push(<span key={`text-${i}`}>{parts[i]}</span>)
        if (i < parts.length - 1) {
          result.push(
            <mark key={`match-${i}`} className="bg-[var(--accent)]/30 text-[var(--text-primary)] px-0.5 rounded font-medium">
              {matches[i]?.text || ''}
            </mark>
          )
        }
      }
      return result
    } catch {
      return text
    }
  }

  if (initialLoading) {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] relative z-10">
        <div className="max-w-6xl mx-auto p-6 space-y-6">
          <Skeleton className="h-12 w-full" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] relative z-10">
      <nav className="sticky top-0 border-b border-[var(--border-default)] bg-[var(--bg-overlay)] backdrop-blur-xl h-12 flex items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Regex className="text-[var(--accent)]" size={20} />
            <span className="font-semibold text-[var(--text-primary)]">RegexGen</span>
            <span className="text-[var(--text-secondary)] text-sm">AI</span>
          </div>
          <div className="hidden sm:flex gap-1 ml-8">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-150 ${
                  activeTab === tab.id 
                    ? 'bg-[var(--accent)]/10 text-[var(--accent)]' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-[var(--text-secondary)] hidden sm:inline">{userName}</span>
          <div className="w-8 h-8 rounded-full bg-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)] text-xs font-semibold">
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 lg:p-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5 space-y-5">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="text-[var(--accent)]" size={18} />
                  <h1 className="text-lg font-semibold">Generate Regex</h1>
                </div>
                
                <form onSubmit={handleGenerate} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider">
                      Description
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="e.g., email but no Yahoo domains, phone numbers with country code"
                      rows={3}
                      className="w-full px-3 py-2 bg-transparent border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15 resize-none transition-all duration-150"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 h-9 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium rounded-md transition-all duration-150 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span className="animate-spin">⟳</span>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          Generate
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleClear}
                      className="h-9 px-3 border border-[var(--border-default)] hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] rounded-md transition-all duration-150"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </form>

                {generatedRegex && (
                  <div className="space-y-4 pt-4 border-t border-[var(--border-default)] animate-fade-in">
                    <div className="bg-[var(--bg-base)]/50 border border-[var(--border-default)] rounded-md p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Pattern</span>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(generatedRegex)
                            setToast({message: 'Copied to clipboard', type: 'success'})
                          }}
                          className="text-xs text-[var(--accent)] hover:underline flex items-center gap-1"
                        >
                          <Terminal size={12} />
                          Copy
                        </button>
                      </div>
                      <code className="text-sm font-mono text-[var(--accent)] break-all block">{generatedRegex}</code>
                    </div>
                    
                    <div className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {regexExplanation}
                    </div>
                    
                    <button
                      onClick={handleSave}
                      className="h-8 px-4 border border-[var(--border-default)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-sm font-medium rounded-md transition-all duration-150 flex items-center gap-2"
                    >
                      <Save size={14} />
                      Save to Library
                    </button>
                  </div>
                )}
              </div>

              <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5 space-y-5">
                <div className="flex items-center gap-2 mb-4">
                  <Play className="text-[var(--accent)]" size={18} />
                  <h2 className="text-lg font-semibold">Test Bench</h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider">
                      Sample Text
                    </label>
                    <textarea
                      value={testText}
                      onChange={(e) => setTestText(e.target.value)}
                      placeholder="Paste text here to test your regex..."
                      rows={6}
                      className="w-full px-3 py-2 bg-transparent border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15 resize-none font-mono transition-all duration-150"
                    />
                  </div>
                  
                  <button
                    onClick={handleTest}
                    disabled={!generatedRegex}
                    className="h-9 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-md transition-all duration-150 flex items-center gap-2"
                  >
                    <Play size={14} />
                    Run Test
                  </button>
                  
                  {matches.length > 0 && (
                    <div className="mt-4 animate-fade-in">
                      <h3 className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                        {matches.length} matches found
                      </h3>
                      <div className="bg-[var(--bg-base)]/50 border border-[var(--border-default)] rounded-md p-4 font-mono text-sm leading-relaxed overflow-x-auto">
                        {highlightMatches(testText, generatedRegex)}
                      </div>
                      {matches.some(m => m.groups.length > 0) && (
                        <div className="mt-3 space-y-1">
                          <span className="text-xs text-[var(--text-secondary)]">Capture groups:</span>
                          {matches.map((match, idx) => (
                            <div key={idx} className="text-xs font-mono text-[var(--accent)]">
                              Match {idx + 1}: {match.groups.join(', ')}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <h2 className="text-lg font-semibold">Saved Patterns</h2>
                <div className="flex gap-2">
                  <div className="relative flex-1 sm:flex-none">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" size={14} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search patterns..."
                      className="w-full sm:w-48 h-8 pl-9 pr-3 bg-transparent border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none transition-all duration-150"
                    />
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-8 px-2 bg-transparent border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none transition-all duration-150"
                  >
                    <option value="date">Newest</option>
                    <option value="name">Name</option>
                    <option value="category">Category</option>
                  </select>
                </div>
              </div>
              
              {filteredItems.length === 0 ? (
                <div className="text-center py-12 text-[var(--text-secondary)] border border-dashed border-[var(--border-default)] rounded-lg">
                  <div className="text-3xl mb-3 opacity-50">📭</div>
                  <p className="text-sm mb-2">No patterns found</p>
                  <button 
                    onClick={() => setActiveTab('home')}
                    className="text-[var(--accent)] hover:underline text-sm font-medium"
                  >
                    Generate your first pattern
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredItems.map((item) => (
                    <PatternCard
                      key={item.id}
                      {...item}
                      onDelete={handleDelete}
                      onClick={() => handleLoadPattern(item)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-xl font-semibold">Dashboard</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5">
                <div className="text-3xl font-semibold text-[var(--accent)] mb-1">{totalPatterns}</div>
                <div className="text-sm text-[var(--text-secondary)]">Total Patterns</div>
                <div className="mt-2 text-xs text-[var(--text-tertiary)]">Across {Object.keys(categories).length} categories</div>
              </div>
              
              <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5">
                <div className="text-3xl font-semibold text-[var(--color-success)] mb-1">{avgMatches.toFixed(1)}</div>
                <div className="text-sm text-[var(--text-secondary)]">Avg Matches/Pattern</div>
                <div className="mt-2 text-xs text-[var(--text-tertiary)]">Based on test results</div>
              </div>
              
              <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5">
                <div className="text-3xl font-semibold text-[var(--color-warning)] mb-1">{items.filter(i => i.category === 'Custom').length}</div>
                <div className="text-sm text-[var(--text-secondary)]">Custom Patterns</div>
                <div className="mt-2 text-xs text-[var(--text-tertiary)]">User generated</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5">
                <h2 className="text-sm font-semibold mb-4 uppercase tracking-wider text-[var(--text-secondary)]">Category Breakdown</h2>
                <div className="space-y-3">
                  {Object.entries(categories).sort((a, b) => b[1] - a[1]).map(([cat, count]) => (
                    <div key={cat} className="flex items-center justify-between">
                      <span className="text-sm text-[var(--text-primary)]">{cat}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-[var(--bg-base)] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[var(--accent)] rounded-full"
                            style={{ width: `${(count / totalPatterns) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-[var(--text-secondary)] w-6 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-5">
                <h2 className="text-sm font-semibold mb-4 uppercase tracking-wider text-[var(--text-secondary)]">Recent Activity</h2>
                {items.length === 0 ? (
                  <p className="text-[var(--text-secondary)] text-sm">No activity yet</p>
                ) : (
                  <div className="space-y-2">
                    {items.slice(0, 5).map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2 border-b border-[var(--border-default)] last:border-0">
                        <div>
                          <div className="text-sm font-medium text-[var(--text-primary)]">{item.name}</div>
                          <div className="text-xs text-[var(--text-tertiary)]">{item.createdAt}</div>
                        </div>
                        <span className="text-xs px-2 py-1 bg-[var(--bg-base)] rounded text-[var(--text-secondary)]">
                          {item.category}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto animate-fade-in">
            <h1 className="text-xl font-semibold mb-6">Settings</h1>
            
            <div className="bg-[var(--bg-raised)] backdrop-blur-xl border border-[var(--border-default)] rounded-lg p-6 space-y-6">
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider">
                  Display Name
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full h-9 px-3 bg-transparent border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15 transition-all duration-150"
                />
                <p className="mt-1 text-xs text-[var(--text-tertiary)]">Used for personalization</p>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">Dark Mode</div>
                  <div className="text-xs text-[var(--text-secondary)]">Toggle between light and dark themes</div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`w-11 h-6 rounded-full transition-colors duration-150 ${darkMode ? 'bg-[var(--accent)]' : 'bg-[var(--bg-hover)]'} relative`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-150 flex items-center justify-center ${darkMode ? 'translate-x-5' : ''}`}>
                    {darkMode ? <Moon size={10} className="text-[var(--bg-base)]" /> : <Sun size={10} className="text-[var(--bg-base)]" />}
                  </span>
                </button>
              </div>
              
              <div className="pt-6 border-t border-[var(--border-default)]">
                <button
                  onClick={handleExport}
                  className="h-9 px-4 border border-[var(--border-default)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-sm font-medium rounded-md transition-all duration-150 flex items-center gap-2"
                >
                  <Download size={14} />
                  Export Data (JSON)
                </button>
                <p className="mt-2 text-xs text-[var(--text-tertiary)]">Copy all your saved patterns to clipboard</p>
              </div>

              <div className="pt-6 border-t border-[var(--border-default)]">
                <div className="text-xs text-[var(--text-tertiary)]">
                  <p className="font-medium text-[var(--text-secondary)] mb-1">RegexGen AI v1.0</p>
                  <p>Built with Next.js 14 and Kimi K2.5</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}