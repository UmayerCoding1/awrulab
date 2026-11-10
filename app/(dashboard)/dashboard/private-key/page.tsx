'use client'

import React, { useState, useMemo, useCallback } from 'react'
import {
  KeyRound,
  Eye,
  EyeOff,
  Copy,
  Check,
  Trash2,
  Plus,
  X,
  ShieldCheck,
  Lock,
  Database,
  Sparkles,
  CreditCard,
  Cloud,
  Search,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/provider/toster-provider'

interface KeyItem {
  id: string
  name: string
  value: string
  createdAt: string
}

const INITIAL_KEYS: KeyItem[] = [
  {
    id: 'key-openai',
    name: 'OpenAI API Key',
    value: 'sk-proj-9xL82MnPqRt5Vw4YzAbCdEfGhIjKlMnOpQrStUvWxYz0123456789',
    createdAt: '2026-11-08',
  },
  {
    id: 'key-gemini',
    name: 'Gemini API Key',
    value: 'AIzaSyD9xL82MnPqRt5Vw4YzAbCdEfGhIjKlMnOpQrSt',
    createdAt: '2026-11-06',
  },
  {
    id: 'key-database',
    name: 'Database URL',
    value: 'postgres://postgres.abc123xyz:supersecretpass@aws-0-us-east-1.pooler.supabase.com:6543/postgres',
    createdAt: '2026-11-02',
  },
  {
    id: 'key-stripe',
    name: 'Stripe Secret Key',
    value: 'sk_live_51Oz9k9ABCDEF1234567890ghijklmnopqrstu',
    createdAt: '2026-10-29',
  },
  {
    id: 'key-cloudinary',
    name: 'Cloudinary API Key',
    value: 'cloudinary://123456789012345:aBcDeFgHiJkLmNoPqRsTuVwXyZ@cloudname',
    createdAt: '2026-10-15',
  },
]

function maskKeyValue(value: string): string {
  if (value.startsWith('sk-proj-')) {
    return 'sk-proj-••••••••••••••••••••••••••••••••••••••••'
  }
  if (value.startsWith('sk_live_')) {
    return 'sk_live_••••••••••••••••••••••••••••••••••••••'
  }
  if (value.startsWith('sk-')) {
    return 'sk-••••••••••••••••••••••••••••••••••••••••'
  }
  if (value.startsWith('AIzaSy')) {
    return 'AIzaSy-••••••••••••••••••••••••••••••••••'
  }
  if (value.startsWith('postgres://')) {
    return 'postgres://••••••••••••••••••••••••••••••••••••'
  }
  if (value.startsWith('cloudinary://')) {
    return 'cloudinary://••••••••••••••••••••••••••••••••'
  }
  if (value.length > 8) {
    return `${value.slice(0, 4)}••••••••••••••••••••••••${value.slice(-4)}`
  }
  return '••••••••••••••••••••••••'
}

function getKeyIcon(name: string) {
  const lower = name.toLowerCase()
  if (lower.includes('openai') || lower.includes('gemini') || lower.includes('ai')) {
    return Sparkles
  }
  if (lower.includes('database') || lower.includes('postgres') || lower.includes('sql')) {
    return Database
  }
  if (lower.includes('stripe') || lower.includes('payment')) {
    return CreditCard
  }
  if (lower.includes('cloudinary') || lower.includes('cloud')) {
    return Cloud
  }
  return KeyRound
}

export default function PrivateKeyStorePage() {
  const [keys, setKeys] = useState<KeyItem[]>(INITIAL_KEYS)
  const [searchQuery, setSearchQuery] = useState('')
  const [revealedKeyIds, setRevealedKeyIds] = useState<Record<string, boolean>>({})
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null)

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [newKeyValue, setNewKeyValue] = useState('')
  const [formError, setFormError] = useState('')

  const [keyToDelete, setKeyToDelete] = useState<KeyItem | null>(null)

  const { showToast } = useToast()

  const filteredKeys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return keys
    return keys.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q)
    )
  }, [keys, searchQuery])

  const toggleReveal = useCallback((id: string) => {
    setRevealedKeyIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }, [])

  const handleCopy = useCallback(
    async (key: KeyItem) => {
      try {
        await navigator.clipboard.writeText(key.value)
        setCopiedKeyId(key.id)
        showToast({
          title: 'Copied to clipboard',
          subTitle: `${key.name} value has been copied`,
          variant: 'success',
        })
        setTimeout(() => {
          setCopiedKeyId((current) => (current === key.id ? null : current))
        }, 2000)
      } catch {
        showToast({
          title: 'Copy failed',
          subTitle: 'Unable to access clipboard',
          variant: 'error',
        })
      }
    },
    [showToast]
  )

  const handleOpenAddModal = useCallback(() => {
    setNewKeyName('')
    setNewKeyValue('')
    setFormError('')
    setIsAddModalOpen(true)
  }, [])

  const handleCloseAddModal = useCallback(() => {
    setIsAddModalOpen(false)
    setNewKeyName('')
    setNewKeyValue('')
    setFormError('')
  }, [])

  const handleAddKey = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const trimmedName = newKeyName.trim()
      const trimmedValue = newKeyValue.trim()

      if (!trimmedName || !trimmedValue) {
        setFormError('Please enter both key name and value.')
        return
      }

      const newKey: KeyItem = {
        id: `key-${Date.now()}`,
        name: trimmedName,
        value: trimmedValue,
        createdAt: new Date().toISOString().split('T')[0],
      }

      setKeys((prev) => [newKey, ...prev])
      setIsAddModalOpen(false)
      setNewKeyName('')
      setNewKeyValue('')
      setFormError('')

      showToast({
        title: 'Key added',
        subTitle: `${trimmedName} stored securely`,
        variant: 'success',
      })
    },
    [newKeyName, newKeyValue, showToast]
  )

  const handleConfirmDelete = useCallback(() => {
    if (!keyToDelete) return

    setKeys((prev) => prev.filter((item) => item.id !== keyToDelete.id))
    showToast({
      title: 'Key deleted',
      subTitle: `${keyToDelete.name} was removed`,
      variant: 'info',
    })
    setKeyToDelete(null)
  }, [keyToDelete, showToast])

  return (
    <div className="min-h-full w-full bg-white dark:bg-neutral-950 text-[#111827] dark:text-neutral-100 p-6 sm:p-8 lg:p-10 space-y-8 max-w-[1536px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 dark:border-neutral-800 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="size-9 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 flex items-center justify-center text-[#2563EB]">
              <Lock className="size-4.5" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white font-heading">
              Private Key Store
            </h1>
          </div>
          <p className="text-sm text-[#6B7280] dark:text-neutral-400">
            Securely store and manage your API keys, tokens, and other sensitive credentials.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAddModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>+ Add New Key</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#6B7280]" />
          <Input
            type="text"
            placeholder="Search keys..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-800 text-sm text-[#111827] dark:text-white placeholder:text-[#6B7280]"
          />
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 text-xs text-[#6B7280] dark:text-neutral-400">
            <ShieldCheck className="size-3.5 text-emerald-600 dark:text-emerald-500" />
            <span>End-to-End Encrypted</span>
          </div>
          <div className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 text-xs font-medium text-[#111827] dark:text-neutral-200">
            <span>{keys.length} {keys.length === 1 ? 'Key' : 'Keys'}</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-neutral-800 bg-gray-50/75 dark:bg-neutral-800/40">
                <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-neutral-400 w-[28%]">
                  Key Name
                </th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-neutral-400 w-[54%]">
                  Key Value
                </th>
                <th className="text-right px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-neutral-400 w-[18%]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-neutral-800">
              {filteredKeys.map((item) => {
                const Icon = getKeyIcon(item.name)
                const isRevealed = !!revealedKeyIds[item.id]
                const isCopied = copiedKeyId === item.id

                return (
                  <tr
                    key={item.id}
                    className="group hover:bg-gray-50/70 dark:hover:bg-neutral-800/40 transition-colors"
                  >
                    <td className="px-6 py-4 align-middle">
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-lg bg-gray-100 dark:bg-neutral-800 border border-gray-200/70 dark:border-neutral-700/70 flex items-center justify-center text-[#111827] dark:text-neutral-200 shrink-0">
                          <Icon className="size-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-sm text-[#111827] dark:text-white truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#6B7280] dark:text-neutral-400">
                            Added {item.createdAt}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <div className="inline-flex items-center max-w-full">
                        <code className="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-neutral-800/80 border border-gray-200/80 dark:border-neutral-700/80 font-mono text-xs sm:text-sm text-[#111827] dark:text-neutral-200 tracking-wider truncate select-all">
                          {isRevealed ? item.value : maskKeyValue(item.value)}
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.id)}
                          aria-label={isRevealed ? `Hide ${item.name}` : `Show ${item.name}`}
                          className="p-2 rounded-lg text-[#6B7280] hover:text-[#111827] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                          title={isRevealed ? 'Hide key' : 'Show key'}
                        >
                          {isRevealed ? (
                            <EyeOff className="size-4" />
                          ) : (
                            <Eye className="size-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          aria-label={`Copy ${item.name}`}
                          className="p-2 rounded-lg text-[#6B7280] hover:text-[#111827] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                          title={isCopied ? 'Copied' : 'Copy key'}
                        >
                          {isCopied ? (
                            <Check className="size-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Copy className="size-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setKeyToDelete(item)}
                          aria-label={`Delete ${item.name}`}
                          className="p-2 rounded-lg text-[#6B7280] hover:text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                          title="Delete key"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredKeys.length === 0 && (
          <div className="py-16 text-center">
            <div className="size-12 rounded-xl bg-gray-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-3 text-[#6B7280]">
              <KeyRound className="size-6" />
            </div>
            <p className="text-sm font-medium text-[#111827] dark:text-white">
              {searchQuery ? 'No matching keys found' : 'No private keys stored'}
            </p>
            <p className="text-xs text-[#6B7280] dark:text-neutral-400 mt-1 max-w-sm mx-auto">
              {searchQuery
                ? 'Try adjusting your search terms.'
                : 'Securely store and manage your API keys, tokens, and other sensitive credentials.'}
            </p>
            {!searchQuery && (
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <Plus className="size-3.5" />
                <span>Add Your First Key</span>
              </button>
            )}
          </div>
        )}
      </div>

      {isAddModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-key-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={handleCloseAddModal}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-full max-w-lg rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-2xl z-10 space-y-5 animate-in fade-in-0 zoom-in-95 duration-150">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="add-key-title"
                  className="text-lg font-semibold text-[#111827] dark:text-white font-heading"
                >
                  Add New Key
                </h2>
                <p className="text-sm text-[#6B7280] dark:text-neutral-400 mt-1">
                  Enter a name and value for your new key.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseAddModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleAddKey} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="add-key-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#111827] dark:text-neutral-200"
                >
                  Key Name
                </label>
                <Input
                  id="add-key-name"
                  type="text"
                  required
                  placeholder="e.g. OpenAI API Key"
                  value={newKeyName}
                  onChange={(e) => {
                    setNewKeyName(e.target.value)
                    if (formError) setFormError('')
                  }}
                  className="w-full bg-white dark:bg-neutral-800 border-gray-300 dark:border-neutral-700 text-[#111827] dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="add-key-value"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#111827] dark:text-neutral-200"
                >
                  Key Value
                </label>
                <Textarea
                  id="add-key-value"
                  required
                  rows={4}
                  placeholder="Paste your secret key or token here..."
                  value={newKeyValue}
                  onChange={(e) => {
                    setNewKeyValue(e.target.value)
                    if (formError) setFormError('')
                  }}
                  className="w-full font-mono text-xs bg-white dark:bg-neutral-800 border-gray-300 dark:border-neutral-700 text-[#111827] dark:text-white resize-none"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#EF4444]">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-neutral-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseAddModal}
                  className="cursor-pointer border-gray-200 dark:border-neutral-700 text-[#111827] dark:text-white"
                >
                  Cancel
                </Button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium shadow-xs transition-colors cursor-pointer"
                >
                  Add Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {keyToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-key-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setKeyToDelete(null)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-full max-w-md rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-2xl z-10 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setKeyToDelete(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="size-11 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/40 flex items-center justify-center text-[#EF4444]">
              <Trash2 className="size-5" />
            </div>

            <div className="space-y-1">
              <h2
                id="delete-key-title"
                className="text-lg font-semibold text-[#111827] dark:text-white font-heading"
              >
                Delete Key
              </h2>
              <p className="text-sm text-[#6B7280] dark:text-neutral-400">
                Are you sure you want to delete this key?
              </p>
              <p className="text-xs font-medium text-[#EF4444]">
                This action cannot be undone.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50 dark:bg-neutral-800/70 border border-gray-200 dark:border-neutral-700/80 flex items-center gap-2.5">
              <KeyRound className="size-4 text-[#6B7280] dark:text-neutral-400 shrink-0" />
              <span className="font-semibold text-sm text-[#111827] dark:text-white truncate">
                {keyToDelete.name}
              </span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-neutral-800">
              <Button
                type="button"
                variant="outline"
                onClick={() => setKeyToDelete(null)}
                className="cursor-pointer border-gray-200 dark:border-neutral-700 text-[#111827] dark:text-white"
              >
                Cancel
              </Button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg bg-[#EF4444] hover:bg-red-600 active:bg-red-700 text-white text-sm font-medium shadow-xs transition-colors cursor-pointer"
              >
                Delete Key
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}