import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'

const FormInputItem = ({ form, name, description, placeholder, label, children, disabled = false }: {
    // eslint-disable-next-line
    form: any,
    disabled?: boolean,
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
                    {
                        children ?
                            (
                                React.cloneElement(children as React.ReactElement, {
                                    field,
                                    disabled,
                                    placeholder
                                })
                            )
                            :
                            <FormControl>
                                <Input disabled={disabled} placeholder={placeholder} {...field} />
                            </FormControl>
                    }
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