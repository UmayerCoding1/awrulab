'use client'

import React from 'react'
import { useProjectStore } from '@/store/project.store'
import { CheckCircle, Clock, AlertCircle, LayoutList } from 'lucide-react'
import { ChartPieSimple } from './test-chart'
import { StatusChart } from './status-chart'

interface SummaryProps {
  setActiveTab: (tab: 'summary' | 'board' | 'docs' | 'attachments' | 'api') => void;
}

const Summary = ({ setActiveTab }: SummaryProps) => {
  const { summary } = useProjectStore()

  if (!summary) {
    return (
      <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs">
        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">Summary</h2>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">No summary data available.</p>
      </div>
    )
  }

  const { statistics, chartData, activitys } = summary

  const statItems = [
    {
      title: 'Total Tasks',
      value: statistics.totalTasks,
      icon: LayoutList,
    },
    {
      title: 'Completed',
      value: statistics.completedTasks,
      icon: CheckCircle,
    },
    {
      title: 'High Priority',
      value: statistics.highPriorityTasks,
      icon: AlertCircle,
    },
    {
      title: 'Due Soon',
      value: statistics.dueSoon,
      icon: Clock,
    },
  ]

  const chartItems = [
    { label: 'Todo', value: chartData.totalTodoTask },
    { label: 'In Progress', value: chartData.totalInProgressTask },
    { label: 'In Review', value: chartData.totalInReviewTask },
    { label: 'Done', value: chartData.totalDoneTask },
  ]



  const maxChartValue = Math.max(...chartItems.map((item) => item.value), 1)

  return (
    <div className="space-y-5 p-4">
      <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">FILTERS</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="px-3 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                  <Icon size={24} className="text-neutral-600 dark:text-neutral-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    {stat.value} {stat.title}
                  </span>
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    In last 7 days
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex gap-2">
        <div className="flex-1 min-w-0 w-full">
          <StatusChart
            chartsData={{
              todo: chartData.totalTodoTask,
              inProgress: chartData.totalInProgressTask,
              done: chartData.totalDoneTask,
              inReview: chartData.totalInReviewTask,
            }}
            setActiveTab={setActiveTab}
          />
        </div>

        <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">Recent Activity</h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Latest project activities</p>
            </div>
          </div>

          <div className="space-y-3">
            {activitys.length === 0 ? (
              <p className="text-sm text-neutral-500 dark:text-neutral-400">No recent activities.</p>
            ) : (
              activitys.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3"
                >
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 text-[10px] font-semibold">
                    {activity.action.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                        {activity.title}
                      </span>
                      <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
                        {new Date(activity.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                      {activity.description}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Summary
