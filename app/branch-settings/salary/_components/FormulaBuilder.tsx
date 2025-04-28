"use client"
import { Button } from '@/components/ui/button';
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import TooltipWrapper from '@/components/wrappers/TooltipWrapper';
import { salaryComponentsSchema } from '@/schema/SalaryComponentsFormSchema';
import { DecimalToString } from '@/types/serializeTypes';
import { SalaryComponents } from '@prisma/client';
import React from 'react'
import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';

type serializedSalaryComponents = DecimalToString<SalaryComponents>

const FormulaBuilder = ({ form, salaryComponents }: { form: UseFormReturn<z.infer<typeof salaryComponentsSchema>>, salaryComponents: serializedSalaryComponents[] }) => {
    const [formulaViewerStatus, setFormulaViewerStatus] = React.useState<string>("")

    const operators = ["+", "-", "*", "/", "(", ")"]


    const handleOperator = (operator: string) => {
        setFormulaViewerStatus(formulaViewerStatus + operator)
        const current = form.getValues("formula")
        form.setValue("formula", (current || "") + operator)
    }
    const handleOperand = (operand: string) => {
        setFormulaViewerStatus(formulaViewerStatus + operand)
        const current = form.getValues("formula")
        form.setValue("formula", (current || "") + operand)
    }
    const handleNumber = (operand: string) => {
        setFormulaViewerStatus(formulaViewerStatus + operand)
        const current = form.getValues("formula")
        form.setValue("formula", (current || "") + operand)
    }


    return (
        <FormField
            control={form.control}
            name="formula"
            render={({ field }) => (
                <FormItem>
                    <div className='flex flex-col gap-2'>
                        <FormLabel>Create formula</FormLabel>
                        <div className='flex gap-2 items-center flex-shrink border rounded-md p-2'>
                            <p className='text-sm text-muted-foreground'>select components:</p>
                            {
                                salaryComponents.map((component) => (
                                    <TooltipWrapper key={component.id} content='click to add'>
                                        <p className='bg-sky-500 font-semibold text-gray-800 px-3 rounded cursor-pointer' onClick={() => { handleOperand(component.short_name) }}>{component.short_name}</p>
                                    </TooltipWrapper>
                                ))
                            }
                        </div>
                        <div className='flex gap-2 items-center flex-shrink border rounded-md p-2'>
                            <p className='text-sm text-muted-foreground'>select operators:</p>
                            {
                                operators.map((operator) => (
                                    <TooltipWrapper content='click to add' key={operator}>
                                        <p className='bg-yellow-600 font-semibold text-gray-800 px-3 rounded cursor-pointer' onClick={() => { handleOperator(operator) }}>{operator}</p>
                                    </TooltipWrapper>
                                ))
                            }
                        </div>
                        <div className='flex gap-2 items-center flex-shrink border rounded-md p-2'>
                            <p className='text-sm text-muted-foreground'>numbers:</p>
                            {
                                ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "."].map((number) => (
                                    <TooltipWrapper content='click to add' key={number}>
                                        <p className='bg-emerald-600 font-semibold text-gray-800 px-3 rounded cursor-pointer' onClick={() => { handleNumber(number) }}>{number}</p>
                                    </TooltipWrapper>
                                ))
                            }
                        </div>
                        <p className='text-muted-foreground'>Formula view</p>
                        <div className='flex w-full gap-2'>
                            <div className='flex flex-grow gap-2 items-center flex-shrink border rounded-md p-2'>
                                <Input readOnly value={formulaViewerStatus} />
                            </div>
                            <Button variant={"outline"} type='button' onClick={() => { setFormulaViewerStatus(""); form.setValue("formula", "") }}>Clear</Button>
                            <Button variant={"outline"} type='button' onClick={() => { console.log(form.getValues("formula")) }}>View</Button>
                        </div>
                        <FormControl>
                            <Input hidden {...field} className='hidden' />
                        </FormControl>
                    </div>
                    <FormDescription>
                        Select the type of the component(Addition: adds to salary, Deduction: subtracts from salary).
                    </FormDescription>
                    <FormMessage />
                </FormItem>
            )}
        />
    )
}

export default FormulaBuilder