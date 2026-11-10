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
import { PrivateKeyHeader } from '@/components/dashboard/private-key/private-key-header'
import { PrivateKeyTable } from '@/components/dashboard/private-key/private-key-table'
import axiosInstance, { ApiResponse } from '@/lib/axios'
import useKey from '@/hooks/useKey'

interface KeyItem {
  id: string;
  keyName: string;
  keyValue: string;
  createdAt: string
}



export default function PrivateKeyStorePage() {
  const [keys, setKeys] = useState<KeyItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [revealedKeyIds, setRevealedKeyIds] = useState<Record<string, boolean>>({})
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null)

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [newKeyValue, setNewKeyValue] = useState('')
  const [formError, setFormError] = useState('')

  const [keyToDelete, setKeyToDelete] = useState<KeyItem | null>(null)

  const { showToast } = useToast();
  const { refetch, KeyData } = useKey();





  const handleCopy = useCallback(
    async (key: KeyItem) => {
      try {
        console.log(key)
        await navigator.clipboard.writeText(key.keyValue)
        setCopiedKeyId(key.id)
        showToast({
          title: 'Copied to clipboard',
          subTitle: `${key.keyName} value has been copied`,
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
    async (e: React.FormEvent) => {
      try {
        e.preventDefault()
        const trimmedName = newKeyName.trim()
        const trimmedValue = newKeyValue.trim()

        if (!trimmedName || !trimmedValue) {
          setFormError('Please enter both key name and value.')
          return
        }

        const newKey = {
          keyName: trimmedName,
          keyValue: trimmedValue,
        }

        const response: ApiResponse = await axiosInstance.post('/key', newKey);
        if (response.success) {
          setIsAddModalOpen(false)
          setNewKeyName('')
          setNewKeyValue('')
          setFormError('')
          refetch();
          showToast({
            title: 'Key added',
            subTitle: `${trimmedName} stored securely`,
            variant: 'success',
          })
        }



      } catch (error) {
        console.log(error)
      }
    },
    [newKeyName, newKeyValue, showToast]
  )

  const handleConfirmDelete = useCallback(() => {
    if (!keyToDelete) return

    setKeys((prev) => prev.filter((item) => item.id !== keyToDelete.id))
    showToast({
      title: 'Key deleted',
      subTitle: `${keyToDelete.keyName} was removed`,
      variant: 'info',
    })
    setKeyToDelete(null)
  }, [keyToDelete, showToast])
  //dsdk
  return (
    <div className="min-h-full w-full bg-white dark:bg-neutral-950 text-[#111827] dark:text-neutral-100 p-6 sm:p-8 lg:p-10 space-y-8 max-w-[1536px] mx-auto">

      <PrivateKeyHeader handleOpenAddModal={handleOpenAddModal} />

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
            <span>{KeyData?.length} {KeyData?.length === 1 ? 'Key' : 'Keys'}</span>
          </div>
        </div>
      </div>

      <PrivateKeyTable handleCopy={handleCopy} />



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


    </div>
  )
}