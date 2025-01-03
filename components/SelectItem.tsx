import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { FormControl } from './ui/form'

type Props = {
    items: { value: string, name: string }[]
    field?: any
    placeholder?: string
    disabled?: boolean
}

const SelectComponent = ({ items, field, placeholder, disabled = false }: Props) => {
    return (
        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={disabled}>
            <FormControl>
                <SelectTrigger>
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
            </FormControl>
            <SelectContent>
                {
                    items.map((item, index) => (
                        <SelectItem key={index} value={item.value}>{item.name}</SelectItem>
                    ))
                }
            </SelectContent>
        </Select>
    )
}

export default SelectComponent