"use client"

import * as React from "react"
import { useState } from "react"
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
import { ComponentInput, salaryAssign } from "@/actions/salary/assign"
import Decimal from "decimal.js"
import { Input } from "@/components/ui/input"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"

interface Props {
  selectedEmployees: Employee[]
  salaryComponents: serializedSalaryComponents[]
}

export function AssignDrawer({selectedEmployees,salaryComponents}:Props) {
  const [selectedSalaryComponents,setSelectedSalaryComponents] = useState<ComponentInput[]>([]);

  const addSalaryComponent = (component:ComponentInput)=>
  {
      const newComp:ComponentInput = {
        salary_component_id:component.salary_component_id,
        amount: new Decimal(0),
        name:component.name,
        short_name:component.short_name
      }
      if(!selectedSalaryComponents.map((comp)=>(comp.salary_component_id)).includes(component.salary_component_id)){
        setSelectedSalaryComponents((prev)=>[...prev,newComp])
      }
  }

  const handleAmountChange = (value: string, id: string) => {
    const updated = selectedSalaryComponents.map((elem) => {
      if (elem.salary_component_id === id) {
        return {
          ...elem,
          amount: new Decimal(value || 0),
        };
      }
      return elem;
    });
  
    setSelectedSalaryComponents(updated);
  };

  const saveMutation = useMutation({
    mutationFn:(data:{
      employees: Employee[],
      componentsInput: ComponentInput[]
    }) =>{
      return salaryAssign(data.employees,data.componentsInput)
    },
    //eslint-disable-next-line
    onSuccess: (status:any) => {
        if(status.success){
          toast.info(`${status.alert}`, {
            duration:9000,
            closeButton:true
          })
        }
    },
    onError: () => {
        toast.success("Something went wrong", { id: "designn" })
    }
})

const assign = ()=>{
  saveMutation.mutate({
    employees:selectedEmployees,
    componentsInput:selectedSalaryComponents
  });
}

  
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
                  <TooltipWrapper key={component.id} content='Click to add'>
                      <div 
                      className={
                        cn('font-semibold px-3 rounded-sm cursor-pointer py-2 flex justify-between',component.type === true ? "bg-green-600/20 text-white" : "bg-red-600 text-white")}
                        onClick={()=>{addSalaryComponent({
                          salary_component_id:component.id,
                          name:component.name,
                          short_name:component.short_name
                        })}}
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
            <div className="flex-[0.5] border rounded-md py-3 px-4">
            <h1 className="text-center font-semibold my-2">Selected Salary Components</h1>
            {
              selectedSalaryComponents.map((component) => (
                  <TooltipWrapper key={component.salary_component_id} content='Click to remove'>
                      <div 
                      className={
                        cn('bg-primary/15 font-semibold px-3 py-2 mb-2 rounded-sm cursor-pointer items-center flex justify-between')}
                        >
                        <div>
                          <p>{component.short_name} - {component.name}</p>
                        </div>
                        <div className="max-w-[400px]">
                          <Input onChange={(e)=>{handleAmountChange(e.target.value, component.salary_component_id)}} type="number" className="bg-black/35" defaultValue={0}/>
                        </div>
                      </div>
                  </TooltipWrapper>
              ))
            }
            </div>
          </div>
          <DrawerFooter className="flex gap-2 justify-center align-center w-full">
            <div className="mx-auto">
            <Button className="mx-auto px-5" onClick={()=>{assign()}}>Assign Salary</Button>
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
