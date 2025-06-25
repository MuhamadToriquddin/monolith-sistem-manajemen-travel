"use client"

import { Badge } from "@/components/ui/badge"
import { capitalizeText } from "@/lib/helper-function/capitalize-text"

export const MethodBadge = ({method}:{method:string})=>{
    if(method === "post"){
    return(
            <Badge 
            className="bg-green-400 text-green-800 w-[50px] rounded-sm py-1 text-xs font-semibold"
            > {capitalizeText(method)}
            </Badge>
        )
    } else if(method === "put"){
        return(
            <Badge 
            className="bg-blue-400 text-blue-800 w-[50px] rounded-sm py-1 text-xs font-semibold"
            > {capitalizeText(method)}
            </Badge>
        )
    } else if(method === "delete"){
        return(
            <Badge 
            className="bg-red-400 text-red-800 w-[50px] rounded-sm py-1  text-xs font-semibold"
            > {capitalizeText(method)}
            </Badge>
        )
    } else{
        return(
            <Badge 
            variant={"outline"}
            > unknown
            </Badge>
        )
    }
    
}