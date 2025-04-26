import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { LeaveRequest } from "@prisma/client"


export function StatusCards({ clCycle, myLeaves, totalLeaves, userTakenCls }: { clCycle: number, myLeaves: LeaveRequest[], totalLeaves: number, userTakenCls: number }) {

    const approved = myLeaves.filter((leave) => leave.status === "APPROVED").length

    return (
        <div className="flex flex-col md:flex-row justify-start px-10 my-5 flex-shrink gap-2">
            <Card className="@container/card w-full md:w-auto">
                <CardHeader className="relative">
                    <CardDescription>CL Status</CardDescription>
                    <CardTitle className="@[250px]/card:text-3xl text-4xl font-semibold tabular-nums">
                        <span className="text-primary">{
                            userTakenCls
                        }
                        </span> out of {totalLeaves}
                    </CardTitle>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1 text-sm">
                    <div className="line-clamp-1 flex font-medium">
                        Casual leaves remaining
                    </div>
                    <div className="text-muted-foreground">
                        <sup>*</sup>Casual leaves reset every {clCycle} months
                    </div>
                </CardFooter>
            </Card>
            <Card className="@container/card w-full md:w-auto">
                <CardHeader className="relative">
                    <CardDescription>Request Status</CardDescription>
                    <CardTitle className="@[250px]/card:text-3xl text-4xl font-semibold tabular-nums">
                        <span className="text-primary">{approved}</span> out of {myLeaves.length}
                    </CardTitle>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1 text-sm">
                    <div className="line-clamp-1 flex font-medium">
                        Requests accepted
                    </div>
                    <div className="text-muted-foreground">
                        <sup>*</sup>Remaining is either pending or rejected
                    </div>
                </CardFooter>
            </Card>
            {/* <Card className="@container/card">
                <CardHeader className="relative">
                    <CardDescription>New Customers</CardDescription>
                    <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
                        1,234
                    </CardTitle>
                    <div className="absolute right-4 top-4">
                        <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
                            <TrendingDownIcon className="size-3" />
                            -20%
                        </Badge>
                    </div>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Down 20% this period <TrendingDownIcon className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Acquisition needs attention
                    </div>
                </CardFooter>
            </Card>
            <Card className="@container/card">
                <CardHeader className="relative">
                    <CardDescription>Active Accounts</CardDescription>
                    <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
                        45,678
                    </CardTitle>
                    <div className="absolute right-4 top-4">
                        <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
                            <TrendingUpIcon className="size-3" />
                            +12.5%
                        </Badge>
                    </div>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Strong user retention <TrendingUpIcon className="size-4" />
                    </div>
                    <div className="text-muted-foreground">Engagement exceed targets</div>
                </CardFooter>
            </Card>
            <Card className="@container/card">
                <CardHeader className="relative">
                    <CardDescription>Growth Rate</CardDescription>
                    <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
                        4.5%
                    </CardTitle>
                    <div className="absolute right-4 top-4">
                        <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
                            <TrendingUpIcon className="size-3" />
                            +4.5%
                        </Badge>
                    </div>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Steady performance <TrendingUpIcon className="size-4" />
                    </div>
                    <div className="text-muted-foreground">Meets growth projections</div>
                </CardFooter>
            </Card> */}
        </div>
    )
}
