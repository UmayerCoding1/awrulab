'use client'

import React, { useState, useRef, useEffect, SetStateAction } from 'react'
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
import { motion, useMotionValue, useTransform } from 'motion/react'
import * as XLSX from 'xlsx'

const MotionImage = motion(Image)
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
    const fileInputRef = useRef<HTMLInputElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const { showToast } = useToast();
    const [sheetFiledsName, setSheetFiledsNames] = useState([]);
    const [sheetData, setSheetData] = useState([]);


    const [isSheetUpload, setIsSheetUpload] = useState<boolean>(false);
    const [isSheetUploadSuccessfull, setIsSheetUploadSuccessfull] = useState(isSheetUpload ? false : true);


    const x = useMotionValue(0)

    const motionImageOpacity = useTransform(x, [0, 90], [1, 0])
    const cardImageOpacity = useTransform(x, [0, 120], [0, 1])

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

        }
    }, [isOpen])

    const handleFile = async (file: File) => {
        if (!file) return
        try {
            const buffer = await file.arrayBuffer()
            const workbook = XLSX.read(buffer, { type: 'array' })
            const sheetName = workbook.SheetNames[0]
            const worksheet = workbook.Sheets[sheetName]
            const rows = XLSX.utils.sheet_to_json<any[]>(worksheet, { header: 1, raw: false, defval: '' })
            const formattedRows: string[][] = rows.map((row) =>
                Array.isArray(row) ? row.map((cell) => String(cell ?? '')) : []
            )
            setFile({
                name: file.name,
                size: file.size,
                rows: formattedRows,
            })
        } catch (error) {
            console.error('Failed to parse file:', error)
        }
    }

    const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (selectedFile) {
            try {
                const buffer = await selectedFile.arrayBuffer()
                const workbook = XLSX.read(buffer, { type: 'array' })
                const sheetName = workbook.SheetNames[0]
                const worksheet = workbook.Sheets[sheetName]
                const sheetData: SetStateAction<never[]> = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

                setSheetFiledsNames(sheetData[0]);
                setSheetData(sheetData.slice(1))
            } catch (error) {
                console.error('Failed to read sheet data:', error)
            }
            handleFile(selectedFile)
            setIsSheetUpload(true)
            setIsSheetUploadSuccessfull(false)
        }
    }



    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    }

    const handleSheetUpload = async () => {
        console.log('sheet filed names:', sheetFiledsName);
        console.log('sheet data:', sheetData);
    }



    if (!isOpen) return null

    return (
        <div className="fixed  inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" onClick={onClose} />
            <div
                ref={modalRef}
                className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col overflow-hidden max-h-[85vh] "
            >
                <div
                    className="space-y-6 p-10"
                >
                    <div className="flex flex-col items-center justify-center py-10">
                        {!isSheetUpload && <Image
                            src="/assets/icons/Layered_Excel_File_Icon.png"
                            alt="Layered Excel File Icon"
                            width={500}
                            height={500}
                            className="w-60 h-60"
                        />}

                        {isSheetUpload && < MotionImage
                            initial={{
                                opacity: 0,
                                x: -10
                            }}
                            animate={
                                isSheetUploadSuccessfull
                                    ? {
                                        opacity: 0,
                                        x: 100,
                                    }
                                    : {
                                        opacity: [0, 1, 1, 0],
                                        x: [0, 20, 70, 100],
                                    }
                            }
                            transition={
                                isSheetUploadSuccessfull
                                    ? {
                                        duration: 0.3,
                                    }
                                    : {
                                        duration: 1,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }
                            }
                            style={{
                                x,
                                opacity: motionImageOpacity,
                            }}
                            src="/assets/icons/Layered_Excel_File_Icon.png"
                            alt="Layered Excel File Icon"
                            width={500}
                            height={500}
                            className="w-34 h-34 rotate-90"
                        />}

                        {isSheetUpload && <div className="relative w-48 h-34">
                            <div className="absolute right-0 -top-3 z-10 w-20 h-10 rounded-2xl rounded-b-none bg-[#87D5DD] flex justify-center gap-2 pt-1">
                                <div className="w-4 h-1 bg-neutral-500/50 rounded-full" />
                                <div className="w-4 h-1 bg-neutral-500/50 rounded-full" />
                            </div>

                            <div className="relative z-20 w-48 h-34 bg-[#87D5DD] shadow-lg shadow-[#87D5DD] rounded-lg rounded-tr-none" />
                            <motion.div
                                style={{
                                    opacity: cardImageOpacity,
                                }}
                                className="absolute z-30 bottom-0 left-[20%]"
                            >
                                <Image
                                    src="/assets/icons/Layered_Excel_File_Icon.png"
                                    alt="Layered Excel File Icon"
                                    width={500}
                                    height={500}
                                    className="w-34 h-34 rotate-90"
                                />
                            </motion.div>
                            <div className="absolute left-0 bottom-0 z-40 w-48 h-28 rounded-b-lg bg-[#87D5DD] border-t-2 border-neutral-200" />
                        </div>}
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

                <div className='w-full mt-4 borde-t flex items-center justify-between border-t p-2 group'>
                    <PrimaryButton
                        variant='outline'
                        className='h-10 min-h-10 rounded-md'
                        onClick={onClose}
                    >
                        Clear
                    </PrimaryButton>
                    <PrimaryButton
                        className='h-10 min-h-10 rounded-md'
                        childBtnStyleClass='rounded-md'
                        onClick={() => handleSheetUpload()}
                    >
                        <img src="/assets/icons/Layered_Excel_File_Icon.png" alt="" className='w-4 h-4 group-hover:animate-pulse' />
                        Upload Sheet
                    </PrimaryButton>
                </div>

            </div>
        </div>
    )
}
