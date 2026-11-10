import { Button } from '@/components/ui/button';
import useKey from '@/hooks/useKey'
import axiosInstance, { ApiResponse } from '@/lib/axios';
import { useToast } from '@/provider/toster-provider';
import { Check, Copy, Eye, EyeOff, KeyRound, Trash2, X } from 'lucide-react';
import React, { useState } from 'react'


interface KeyType {
    id: string;
    keyName: string;
    keyValue: string;
    createdAt: string
}

export const PrivateKeyTable = ({ handleCopy }: { handleCopy: (key: KeyType) => void }) => {
    const { KeyData, refetch } = useKey();
    const [selectedKey, setSelectedKey] = useState<KeyType | null>(null);
    const [selectedDeleteKey, setSelectedDeleteKey] = useState<KeyType | null>(null);
    const { showToast } = useToast();

    const handleShowKeyValue = async (id: string, actionType: 'show' | 'copy') => {
        try {
            console.log(id, actionType)
            if (actionType === 'show') {
                if (selectedKey?.id === id) {
                    setSelectedKey(null);
                    return;
                }
                const res: ApiResponse = await axiosInstance.get(`/key/${id}`);
                if (res.success) {
                    setSelectedKey(res.data);
                }
            }

            if (actionType === 'copy') {
                console.log('copy')
                const res: ApiResponse = await axiosInstance.get(`/key/${id}`);
                if (res.success) {
                    handleCopy(res.data);
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleKeyDelete = async (id: string) => {
        try {
            if (!id) return;
            const response: ApiResponse = await axiosInstance.delete(`/key/${id}`);
            if (response.success) {
                showToast({
                    title: `Delete ${selectedDeleteKey?.keyName} key`,
                    subTitle: 'The key has been permanently removed.',
                    duration: 2000,
                    variant: 'success'
                })
                setSelectedDeleteKey(null);
                refetch();
            }
        } catch (error) {
            console.log(error);
            showToast({
                title: 'Failed to delete key',
                subTitle: 'Something went wrong. Please try again.',
                duration: 3000,
                variant: 'error'
            });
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
                                                onClick={() => handleShowKeyValue(item.id, 'show')}
                                            // aria-label={isRevealed ? `Hide ${item.name}` : `Show ${item.name}`}
                                            // className="p-2 rounded-lg text-[#6B7280] hover:text-[#111827] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                                            // title={isRevealed ? 'Hide key' : 'Show key'}
                                            >
                                                {isRevealed ? (
                                                    <EyeOff className="size-4" />
                                                ) : (
                                                    <Eye className="size-4" />
                                                )}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleShowKeyValue(item.id, 'copy')}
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
                                                onClick={() => setSelectedDeleteKey(item)}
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

            {selectedDeleteKey?.keyValue && <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-key-title"
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
                <div
                    // onClick={() => setKeyToDelete(null)}
                    className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
                />
                <div className="relative w-full max-w-md rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-2xl z-10 space-y-4 animate-in fade-in-0 zoom-in-95 duration-150">
                    <button
                        type="button"
                        // onClick={() => setKeyToDelete(null)}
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
                            {selectedDeleteKey.keyName}
                        </span>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-neutral-800">
                        <Button
                            type="button"
                            variant="outline"
                            // onClick={() => setKeyToDelete(null)}
                            className="cursor-pointer border-gray-200 dark:border-neutral-700 text-[#111827] dark:text-white"
                        >
                            Cancel
                        </Button>
                        <button
                            type="button"
                            onClick={() => handleKeyDelete(selectedDeleteKey.id)}
                            className="px-4 py-2 rounded-lg bg-[#EF4444] hover:bg-red-600 active:bg-red-700 text-white text-sm font-medium shadow-xs transition-colors cursor-pointer"
                        >
                            Delete Key
                        </button>
                    </div>
                </div>
            </div>}
        </div>
    )
}
