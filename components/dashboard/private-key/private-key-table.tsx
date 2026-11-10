import useKey from '@/hooks/useKey'
import axiosInstance, { ApiResponse } from '@/lib/axios';
import { Check, Copy, Eye, EyeOff, Trash2 } from 'lucide-react';
import React, { useState } from 'react'

interface KeyType {
    id: string;
    keyName: string;
    keyValue: string;
    createdAt: string
}

export const PrivateKeyTable = () => {
    const { KeyData } = useKey();
    const [selectedKey, setSelectedKey] = useState<KeyType | null>(null);

    const handleShowKeyValue = async (id: string) => {
        try {
            const res: ApiResponse = await axiosInstance.get(`/key/${id}`);
            if (res.success) {
                setSelectedKey(res.data);
            }
        } catch (error) {
            console.log(error);
        }
    }
    return (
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
                        {KeyData.map((item: KeyType) => {
                            const isRevealed = selectedKey?.id === item.id;

                            return (
                                <tr
                                    key={item.id}
                                    className="group hover:bg-gray-50/70 dark:hover:bg-neutral-800/40 transition-colors"
                                >
                                    <td className="px-6 py-4 align-middle">
                                        <div className="flex items-center gap-3">

                                            <div className="min-w-0">
                                                <p className="font-medium text-sm text-[#111827] dark:text-white truncate">
                                                    {item.keyName}
                                                </p>
                                                <p className="text-xs text-[#6B7280] dark:text-neutral-400">
                                                    Added {item.createdAt}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 align-middle">
                                        <div className="inline-flex items-center  max-w-120">
                                            <code className="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-neutral-800/80 border border-gray-200/80 dark:border-neutral-700/80 font-mono text-xs sm:text-sm text-[#111827] dark:text-neutral-200 tracking-wider truncate select-all">
                                                {isRevealed ? <span>{selectedKey.keyValue}</span>
                                                    : <>
                                                        {Array.from({ length: 50 }).map((_, i) => {
                                                            return <span key={i}>•</span>
                                                        })}
                                                    </>
                                                }

                                            </code>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 align-middle text-right">
                                        <div className="inline-flex items-center justify-end gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => handleShowKeyValue(item.id)}
                                            // aria-label={isRevealed ? `Hide ${item.name}` : `Show ${item.name}`}
                                            // className="p-2 rounded-lg text-[#6B7280] hover:text-[#111827] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                            // title={isRevealed ? 'Hide key' : 'Show key'}
                                            >
                                                {false ? (
                                                    <EyeOff className="size-4" />
                                                ) : (
                                                    <Eye className="size-4" />
                                                )}
                                            </button>
                                            <button
                                                type="button"
                                                // onClick={() => handleCopy(item)}
                                                aria-label={`Copy ${item.keyName}`}
                                                className="p-2 rounded-lg text-[#6B7280] hover:text-[#111827] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                                title={false ? 'Copied' : 'Copy key'}
                                            >
                                                {false ? (
                                                    <Check className="size-4 text-emerald-600 dark:text-emerald-400" />
                                                ) : (
                                                    <Copy className="size-4" />
                                                )}
                                            </button>
                                            <button
                                                type="button"
                                                // onClick={() => setKeyToDelete(item)}
                                                aria-label={`Delete ${item.keyName}`}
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
        </div>
    )
}
