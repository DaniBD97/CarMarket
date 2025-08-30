import React from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";


const DropdownField = ({ item, handleInputChange, carInfo }) => {
    return (
        <Select 
        required={item.required} 
        defaultValue={carInfo?.[item?.name]}
        onValueChange={(value) => handleInputChange(item.name, value)}>
            <SelectTrigger className="w-full">
                <SelectValue placeholder={carInfo?.[item?.name]?carInfo?.[item?.name]:item.label}  />
            </SelectTrigger>
            <SelectContent>
                {item?.options?.map((option, index) => (
                    <SelectItem key={index} value={option}>{option}</SelectItem>
                ))}


            </SelectContent>
        </Select>

    )
}

export default DropdownField