"use client"

import { TrendingUp } from "lucide-react"
import { Pie, PieChart } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"
import Link from "next/link"

export const description = "A simple pie chart";





const chartConfig = {
    value: {
        label: "value",
    },
    todo: {
        label: "To do",
        color: "var(--chart-1)",
    },
    inProgress: {
        label: "In progress",
        color: "var(--chart-2)",
    },
    done: {
        label: "Done",
        color: "var(--chart-3)",
    },
    inReview: {
        label: "In review",
        color: "var(--chart-3)",
    }
} satisfies ChartConfig;


interface StatusChartProps {
    chartsData: {
        todo: number,
        inProgress: number,
        done: number,
        inReview: number,
    }
    setActiveTab: (tab: 'summary' | 'board' | 'attachments' | 'api' | 'development') => void;
}

export function StatusChart({ chartsData, setActiveTab }: StatusChartProps) {
    //update color todo=orange, in progress=blue, done=green, in review=violet
    const chartData = [
        { status: "To do", value: chartsData.todo, fill: "#f97316" },
        { status: "In progress", value: chartsData.inProgress, fill: "#3b82f6" },
        { status: "Completed", value: chartsData.done, fill: "#10b981" },
        { status: "In review", value: chartsData.inReview, fill: "#a855f7" },
    ]
    return (
        <Card className="flex flex-col w-full h-full min-h-87.5">
            <CardHeader className="items-center pb-0 w-full">
                <CardTitle>Status overview</CardTitle>
                <CardDescription>
                    Get a snapshot of the status of your work items. <span onClick={() => setActiveTab('board')} className="text-blue-500 cursor-pointer font-semibold hover:underline">View all work items</span>
                </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-row flex-1 items-center justify-between gap-4  pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="aspect-square w-1/2 max-h-[250px] flex-1"
                >
                    <PieChart>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={chartData}
                            dataKey="value"
                            nameKey="status"
                        />
                    </PieChart>
                </ChartContainer>

                <div className="flex flex-col gap-3 shrink-0">
                    {chartData.map((item) => (
                        <div key={item.status} className="flex items-center gap-2">
                            <div
                                className="h-2.5 w-2.5"
                                style={{ backgroundColor: item.fill }}
                            />
                            <span className="text-sm">{item.status}</span>
                            <span className="text-sm font-medium">{item.value}</span>
                        </div>
                    ))}
                </div>
            </CardContent>

        </Card>
    )
}
