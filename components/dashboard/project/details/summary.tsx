'use client'

import React from 'react'
import { useProjectStore } from '@/store/project.store'
import { CheckCircle, Clock, AlertCircle, LayoutList } from 'lucide-react'

const Summary = () => {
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
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {stat.title}
                </span>
                <div className="p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
                  <Icon size={14} />
                </div>
              </div>
              <span className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                {stat.value}
              </span>
            </div>
          )
        })}
      </div>

      <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">Task Status</h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Tasks by current status</p>
          </div>
        </div>

        <div className="h-36 flex items-end justify-between gap-3 pt-4 px-1">
          {chartItems.map((item) => {
            const heightPercentage = Math.max(10, Math.round((item.value / maxChartValue) * 100))
            return (
              <div
                key={item.label}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
              >
                <div className="relative w-full flex justify-center items-end h-full">
                  <div
                    className="w-full max-w-[32px] rounded-t-md bg-neutral-900 dark:bg-neutral-100 transition-all group-hover:opacity-80"
                    style={{ height: `${heightPercentage}%` }}
                  />
                </div>
                <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  {item.label}
                </span>
                <span className="text-[11px] font-bold text-neutral-900 dark:text-neutral-100">
                  {item.value}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 bg-white dark:bg-neutral-900 shadow-xs">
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
  )
}

export default Summary
