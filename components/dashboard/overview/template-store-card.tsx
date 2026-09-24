import React from 'react'
import Link from 'next/link'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { templateStoreSnapshotData, TemplateStoreSnapshotData } from '@/lib/awrulab-moke-data'

export function TemplateStoreCard({ data = templateStoreSnapshotData }: { data?: TemplateStoreSnapshotData }) {
    return (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                            Template Store Snapshot
                        </h2>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Catalog revenue, digital sales, and asset downloads
                        </p>
                    </div>
                    <Link
                        href="/dashboard/templates"
                        className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors"
                    >
                        <span>Catalog</span>
                        <ChevronRight size={13} />
                    </Link>
                </div>

                <div className="grid grid-cols-3 gap-3 my-4">
                    <div className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/50">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Total Sales</p>
                        <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                            {data.totalSales}
                        </p>
                    </div>
                    <div className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/50">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Store Revenue</p>
                        <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                            {data.totalRevenue}
                        </p>
                    </div>
                    <div className="p-3 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/50">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Active Assets</p>
                        <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mt-0.5">
                            {data.activeTemplates}
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                    {data.templates.map((tpl) => (
                        <div key={tpl.id} className="py-2.5 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                                    {tpl.name}
                                </p>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                    {tpl.category} • {tpl.price}
                                </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                                <div className="text-right">
                                    <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                                        {tpl.revenue}
                                    </p>
                                    <p className="text-[11px] text-neutral-400 dark:text-neutral-500">
                                        {tpl.sales} sold
                                    </p>
                                </div>
                                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
                                    {tpl.growth}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 mt-2">
                <Link
                    href="/dashboard/templates"
                    className="w-full py-2 flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg transition-colors border border-neutral-200/60 dark:border-neutral-800"
                >
                    <span>Manage Template Store</span>
                    <ArrowRight size={13} />
                </Link>
            </div>
        </div>
    )
}
