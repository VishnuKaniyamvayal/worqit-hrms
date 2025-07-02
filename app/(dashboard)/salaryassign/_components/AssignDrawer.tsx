"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Employee } from "@/types/employeeTable"
import { cn } from "@/lib/utils"
import { serializedSalaryComponents } from "@/actions/settings/Salary"
import TooltipWrapper from "@/components/wrappers/TooltipWrapper"
import { Badge } from "@/components/ui/badge"

interface Props {
  selectedEmployees: Employee[]
  salaryComponents: serializedSalaryComponents[]
}

export function AssignDrawer({selectedEmployees,salaryComponents}:Props) {
  
  return (
    <Drawer>
      <DrawerTrigger asChild onClick={(e)=>{
        if(selectedEmployees.length === 0){
          e.preventDefault()
          e.stopPropagation()
        }
      }}>
        <div className="flex items-center gap-2">
          <Button variant={"outline"} 
          className={cn(selectedEmployees.length > 0 ? "shadow-primary shadow-md hover:shadow-primary/50 hover:bg-primary text-muted" : "", "transition-all duration-300 dark:text-white dark:hover:text-white text-black")} 
          disabled={selectedEmployees.length === 0}>
            Assign Salary
          </Button>
        </div>
      </DrawerTrigger>
      <DrawerContent className="">
        <div className="mx-auto w-full">
          <DrawerHeader>
            <DrawerTitle className="text-center text-xl">Assign Salary</DrawerTitle>
            <DrawerDescription className="text-center">{selectedEmployees.length} Accounts Selected</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-1 w-full gap-5 px-5">
            {/* all salary components */}
            <div className="flex-[0.5] border rounded-md py-3 px-4">
            <h1 className="text-center font-semibold my-2">All Salary Components</h1>
            <div className="flex flex-col gap-2">
            {
              salaryComponents.map((component) => (
                  <TooltipWrapper key={component.id} content='click or drag to add'>
                      <div 
                      className={
                        cn(' font-semibold px-3 rounded-sm cursor-pointer py-2 flex justify-between',component.type === true ? "bg-green-600/20 text-white" : "bg-red-600 text-white")}
                        >
                        <p>{component.short_name} - {component.name}</p>
                        <div>
                        {
                          component.type ?
                          <Badge className="bg-green-500 mx-1">Addition</Badge>
                          :
                          <Badge className="bg-red-500 mx-1">deduction</Badge>
                        }
                        {
                          !!component.formula &&
                          <Badge className="bg-emerald-500 ">Contains Formula</Badge>
                        }
                        </div>
                      </div>
                  </TooltipWrapper>
              ))
            }
            </div>
            </div>
            {/* selected salary components */}
            <div className="flex-[0.5] border rounded-md">
            <h1>Selected Components</h1>
            <h1>Selected Components</h1>
            <h1>Selected Components</h1>
            <h1>Selected Components</h1>
            <h1>Selected Components</h1>
            <h1>Selected Components</h1>
            <h1>Selected Components</h1>
            </div>
          </div>
          <DrawerFooter className="flex justify-center align-center w-full">
            <div className="mx-auto">
            <Button className="mx-auto px-5">Assign Salary</Button>
            </div>
            <DrawerClose asChild>
              <div className="mx-auto">
              <Button variant="outline" className="px-5">Cancel</Button>
              </div>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
