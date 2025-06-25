"use client"

import { Button } from "@/components/ui/button"
import { ButtonProps } from "@/lib/tipe/tipe-button"

export const EditButton = ({onClick}:ButtonProps)=>{
    return(
        <Button 
        onClick={onClick}
        type={"submit"}
        
        variant={"default"}
        > Simpan
        </Button>
    )
}