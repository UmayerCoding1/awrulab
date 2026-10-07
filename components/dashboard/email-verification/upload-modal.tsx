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
import Image from 'next/image'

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
        <div className="fixed  inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" onClick={onClose} />
            <div
                ref={modalRef}
                className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col overflow-hidden max-h-[85vh] p-10"
            >
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className="space-y-6"
                >
                    <div className="flex items-center justify-center py-10">
                        {/* <Image
                            src="/assets/icons/Layered_Excel_File_Icon.png"
                            alt="Layered Excel File Icon"
                            width={500}
                            height={500}
                            className="w-60 h-60"
                        /> */}
                    </div>

                    <div className="flex items-center gap-4 justify-center flex-col">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".csv,.xlsx,.xls"
                            onChange={handleFileInputChange}
                            className="hidden"
                        />

                        <h2 className="text-2xl font-semibold">
                            Upload Files
                        </h2>

                        <div className="text-center">
                            <p className="max-w-xl mx-auto">
                                Drag and drop your file here, or{" "}
                                <span
                                    onClick={() => fileInputRef.current?.click()}
                                    className="text-primary font-medium cursor-pointer hover:underline"
                                >
                                    click to select.
                                </span>{" "}
                                Support formats: .xlsx, .xls, .csv
                            </p>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    )
}
