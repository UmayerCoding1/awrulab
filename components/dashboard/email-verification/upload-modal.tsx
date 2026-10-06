'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
    Upload,
    X,
    FileSpreadsheet,
    Loader2,
    CheckCircle2,
    AlertCircle,
    ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PrimaryButton } from '@/components/primary-button'
import { cn } from '@/lib/utils'
import { useToast } from '@/provider/toster-provider'

interface UploadModalProps {
    isOpen: boolean
    onClose: () => void
}

interface UploadedFile {
    name: string
    size: number
    rows: string[][]
}

const SAMPLE_CSV = `name,email,company,status
John Doe,john@example.com,Awru,Pending
Jane Smith,jane@example.com,TechCorp,Verified`

export function UploadModal({ isOpen, onClose }: UploadModalProps) {
    const [file, setFile] = useState<UploadedFile | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [isUploading, setIsUploading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0)
    const [expanded, setExpanded] = useState(false)
    const [columnMap, setColumnMap] = useState({
        name: 0,
        email: 1,
        company: 2,
        status: 3,
    })
    const fileInputRef = useRef<HTMLInputElement>(null)
    const modalRef = useRef<HTMLDivElement>(null)
    const { showToast } = useToast()

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
                onClose()
            }
        }
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside)
            document.body.style.overflow = 'hidden'
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            document.body.style.overflow = ''
        }
    }, [isOpen, onClose])

    useEffect(() => {
        if (!isOpen) {
            setFile(null)
            setUploadProgress(0)
            setIsUploading(false)
            setExpanded(false)
        }
    }, [isOpen])

    const parseCSV = (text: string): string[][] => {
        const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '')
        return lines.map((line) => {
            const result: string[] = []
            let current = ''
            let inQuotes = false
            for (let i = 0; i < line.length; i++) {
                const char = line[i]
                if (char === '"') {
                    inQuotes = !inQuotes
                } else if (char === ',' && !inQuotes) {
                    result.push(current.trim())
                    current = ''
                } else {
                    current += char
                }
            }
            result.push(current.trim())
            return result
        })
    }

    const handleFile = (file: File) => {
        if (!file) return
        const reader = new FileReader()
        reader.onload = (e) => {
            const text = e.target?.result as string
            if (text) {
                const rows = parseCSV(text)
                setFile({
                    name: file.name,
                    size: file.size,
                    rows,
                })
            }
        }
        reader.readAsText(file)
    }

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (selectedFile) {
            handleFile(selectedFile)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const droppedFile = e.dataTransfer.files?.[0]
        if (droppedFile && (droppedFile.name.endsWith('.csv') || droppedFile.name.endsWith('.xlsx') || droppedFile.name.endsWith('.xls'))) {
            handleFile(droppedFile)
        } else {
            showToast({ title: 'Invalid file type', subTitle: 'Please upload a CSV or Excel file.', duration: 3000, variant: 'error' })
        }
    }

    const handleUpload = async () => {
        if (!file) return

        setIsUploading(true)
        setUploadProgress(0)

        try {
            const headers = file.rows[0]
            const dataRows = file.rows.slice(1).filter((row) => row.some((cell) => cell.trim() !== ''))

            const payload = dataRows.map((row) => ({
                name: row[columnMap.name] || '',
                email: row[columnMap.email] || '',
                company: row[columnMap.company] || '',
                status: row[columnMap.status] || 'Pending',
            }))

            const totalRows = payload.length
            let processedRows = 0

            for (const row of payload) {
                try {
                    const response = await fetch('/api/email-verification/upload', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(row),
                    })

                    if (!response.ok) {
                        throw new Error('Upload failed')
                    }
                } catch {
                    console.error('Failed to upload row:', row)
                }

                processedRows++
                setUploadProgress(Math.round((processedRows / totalRows) * 100))
            }

            showToast({ title: 'Upload complete', subTitle: `${processedRows} email${processedRows > 1 ? 's' : ''} sent to Google Sheets.`, duration: 3000, variant: 'success' })
            setFile(null)
            onClose()
        } catch {
            showToast({ title: 'Upload failed', subTitle: 'Please try again.', duration: 3000, variant: 'error' })
        } finally {
            setIsUploading(false)
            setUploadProgress(0)
        }
    }

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" onClick={onClose} />
            <div
                ref={modalRef}
                className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col overflow-hidden max-h-[85vh]"
            >
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-bold text-neutral-900 dark:text-white">Upload Emails to Google Sheets</h2>
                        <p className="text-xs text-neutral-500 mt-0.5">Upload a CSV file with email data</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide p-5">
                    {!file ? (
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className={cn(
                                'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all',
                                isDragging
                                    ? 'border-primary bg-primary/5'
                                    : 'border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600'
                            )}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".csv,.xlsx,.xls"
                                onChange={handleFileInputChange}
                                className="hidden"
                            />
                            <div className="flex flex-col items-center gap-3">
                                <div className="p-3 rounded-full bg-neutral-100 dark:bg-neutral-800">
                                    <Upload size={24} className="text-neutral-500 dark:text-neutral-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-neutral-900 dark:text-white">
                                        Drop your CSV file here or click to browse
                                    </p>
                                    <p className="text-xs text-neutral-500 mt-1">Supports CSV, XLSX, XLS</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700">
                                <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 shrink-0">
                                    <FileSpreadsheet size={20} className="text-neutral-600 dark:text-neutral-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">{file.name}</p>
                                    <p className="text-xs text-neutral-500 mt-0.5">
                                        {formatFileSize(file.size)} · {file.rows.length - 1} email{file.rows.length - 1 !== 1 ? 's' : ''}
                                    </p>
                                </div>
                                {!isUploading && (
                                    <button
                                        onClick={() => setFile(null)}
                                        className="p-1.5 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shrink-0"
                                    >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">Preview</p>
                                    <button
                                        onClick={() => setExpanded(!expanded)}
                                        className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1 transition-colors"
                                    >
                                        {expanded ? 'Collapse' : 'Expand'}
                                        <ChevronDown size={12} className={cn('transition-transform', expanded && 'rotate-180')} />
                                    </button>
                                </div>
                                <div className={cn('rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden', !expanded && 'max-h-32 overflow-hidden')}>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-xs">
                                            <thead>
                                                <tr className="bg-neutral-50 dark:bg-neutral-800/50">
                                                    {file.rows[0].map((header, i) => (
                                                        <th key={i} className="px-3 py-2 text-left font-medium text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
                                                            {header}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {file.rows.slice(1, 6).map((row, i) => (
                                                    <tr key={i} className="border-t border-neutral-100 dark:border-neutral-800">
                                                        {row.map((cell, j) => (
                                                            <td key={j} className="px-3 py-2 text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
                                                                {cell}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    {file.rows.length > 6 && (
                                        <div className="px-3 py-2 text-center text-xs text-neutral-500 border-t border-neutral-100 dark:border-neutral-800">
                                            Showing 5 of {file.rows.length - 1} rows
                                        </div>
                                    )}
                                </div>
                            </div>

                            {isUploading && (
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-neutral-500">Uploading...</span>
                                        <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">{uploadProgress}%</span>
                                    </div>
                                    <div className="h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-primary transition-all duration-300"
                                            style={{ width: `${uploadProgress}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="shrink-0 px-5 py-3 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between gap-3">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        disabled={isUploading}
                        className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                    >
                        Cancel
                    </Button>
                    {file && !isUploading && (
                        <PrimaryButton
                            onClick={handleUpload}
                            className="text-xs rounded-md font-medium h-9 min-h-9"
                            childBtnStyleClass="px-4 py-0 rounded-md"
                        >
                            <Upload size={13} />
                            Upload to Google Sheets
                        </PrimaryButton>
                    )}
                </div>
            </div>
        </div>
    )
}
