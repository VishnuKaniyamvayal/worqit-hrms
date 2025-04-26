"use client"

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Heading from '@/components/Heading'
import MyRequests from './_components/MyRequests'
import { LeaveRequest } from '@prisma/client'
import ApprovalQueue from './_components/ApprovalQueue'

const Leaves = ({ isApprover, clCycle, myLeaves, ApproverQueue, totalLeaves, userTakenCls }: { isApprover: boolean, clCycle: number, myLeaves: LeaveRequest[], ApproverQueue: LeaveRequest[], totalLeaves: number, userTakenCls: number }) => {
    return (
        <div>
            <Tabs defaultValue={"my_requests"} className="mt-2 w-full">
                <div className='flex gap-4 justify-start items-center'>
                    <Heading heading='Leaves' className='' />
                    {isApprover &&
                        <TabsList className="grid grid-cols-2 w-[300px]">
                            <TabsTrigger value="my_requests">My Requests</TabsTrigger>
                            <TabsTrigger value="approval_queue">Approval Queue</TabsTrigger>
                        </TabsList>
                    }
                </div>
                <TabsContent value="my_requests">
                    <MyRequests userTakenCls={userTakenCls} totalLeaves={totalLeaves} clCycle={clCycle} myLeaves={myLeaves} />
                </TabsContent>
                <TabsContent value="approval_queue">
                    <ApprovalQueue ApproverQueue={ApproverQueue} />
                </TabsContent>
            </Tabs>


        </div>
    )
}

export default Leaves