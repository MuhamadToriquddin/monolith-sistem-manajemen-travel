"use client"

import { Badge } from "@/components/ui/badge"
import { capitalizeText } from "@/lib/helper-function/capitalize-text"

export const StatusBadge = ({status}:{status:string})=>{
    if(status === "berhasil"){
    return(
            <Badge 
            className="bg-green-400 text-green-800  rounded-sm py-1  text-xs font-semibold"
            > {capitalizeText(status)}
            </Badge>
        )
    } else if(status === "gagal"){
        return(
            <Badge 
            className="bg-red-400 text-red-800  rounded-sm py-1  text-xs font-semibold"
            > {capitalizeText(status)}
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

export const StatusBadgePesanan = ({status}:{status:string})=>{
    if(status === "uncompleted"){
    return(
            <Badge 
            className="bg-yellow-400 text-yellow-800  rounded-sm py-1  text-xs font-semibold"
            > {capitalizeText(status)}
            </Badge>
        )
    } else if(status === "completed"){
        return(
            <Badge 
            className="bg-green-400 text-green-800  rounded-sm py-1  text-xs font-semibold"
            > {capitalizeText(status)}
            </Badge>
        )
    } else if(status === "canceled"){
        return(
            <Badge 
            className="bg-red-400 text-red-800  rounded-sm py-1  text-xs font-semibold"
            > {capitalizeText(status)}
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