'use client'

import React from 'react'
import {
    OverviewHeader,
    RevenueCard,
    MetricCards,
    NewUsersCard,
    RevenueChartCard,
    LeadsPipelineCard,
    UpcomingTasksCard,
    RecentLeadsCard,
    RecentProposalsCard,
    ActiveProjectsCard,
    TemplateStoreCard,
    AiAutomationCard,
    RecentActivityCard,
    QuickActionsCard,
} from './overview/index'

export default function AwrulabOverview() {
    return (
        <div className="flex-1 p-4 md:p-6 space-y-6 max-w-[1600px] mx-auto w-full">
            <OverviewHeader />

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-5">
                    <RevenueCard />
                </div>
                <div className="lg:col-span-7">
                    <MetricCards />
                </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-4">
                    <NewUsersCard />
                </div>
                <div className="lg:col-span-8 flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <RevenueChartCard />
                        <LeadsPipelineCard />
                    </div>
                    <UpcomingTasksCard />
                </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <RecentLeadsCard />
                <RecentProposalsCard />
            </section>

            <section>
                <ActiveProjectsCard />
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <TemplateStoreCard />
                <AiAutomationCard />
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <RecentActivityCard />
                <QuickActionsCard />
            </section>
        </div>
    )
}