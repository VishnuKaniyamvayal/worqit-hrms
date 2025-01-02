import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'

const FormInputItem = ({ form, name, description, placeholder, label, children }: {
    form: any,
    name: string,
    description?: string,
    placeholder?: string,
    label: string
    children?: React.ReactNode
}) => {
    return (
        <FormField
            control={form.control}
            name={name}
            render={({ field }) => (
                <FormItem>
                    <FormLabel>{label}</FormLabel>
                    <FormControl>
                        {
                            children ?
                                children
                                :
                                <Input placeholder={placeholder} {...field} />
                        }
                    </FormControl>
                    <FormDescription>
                        <span className='text-xs pl-2 text-muted-foreground'>{description}</span>
                    </FormDescription>
                    <FormMessage />
                </FormItem>
            )}
        />
    )
}

export default FormInputItem