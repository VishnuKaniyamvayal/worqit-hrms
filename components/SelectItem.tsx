import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { FormControl } from './ui/form'

type Props = {
    items: { value: string, name: string }[]
    // eslint-disable-next-line
    field?: any
    placeholder?: string
    disabled?: boolean
    // eslint-disable-next-line
    onChange?: (value: any) => void
    defaultValue?: string;
}

const SelectComponent = ({ items, field, placeholder, disabled = false, onChange, defaultValue }: Props) => {
    const handleChange = (value: string) => {
        field.onChange(value); // Update the form field
        if (onChange) onChange(value); // Call the additional function
    };
    return (
        <Select onValueChange={handleChange} defaultValue={defaultValue ?? field.value} disabled={disabled}>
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