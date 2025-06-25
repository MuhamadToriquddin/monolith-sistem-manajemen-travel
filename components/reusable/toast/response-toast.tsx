"use client"

import {
  Check,
  FileX,
  X
} from "lucide-react"

interface ResponseToastProps{
    description:string,
    kode_status:number
}

export function ResponseToast({description,kode_status}:ResponseToastProps){
    if(kode_status >= 200 && kode_status < 300 ){
        return(
        <div className="space-y-2">
            <div className="flex gap-2 items-center">
            <div className="flex items-center justify-center rounded-full bg-green-700 w-4 h-4">
            <Check className=" text-white" size={10} />
            </div>
            <p className="text-sm font-semibold">Aksi berhasil</p> 
            </div>
            <p className="text-xs font-normal">{description}</p>
        </div>
    )
    } else if(kode_status >= 400 && kode_status < 500){
        return(
        <div className="space-y-2">
            <div className="flex gap-2 items-center">
            <div className="flex items-center justify-center rounded-full bg-yellow-700 w-4 h-4">
            <FileX className=" text-white" size={10} />
            </div>
            <p className="text-sm font-semibold">Aksi tidak valid</p> 
            </div>
            <p className="text-xs font-normal">{description}</p>
        </div>
    )
    } else {
        return(
        <div className="space-y-2">
            <div className="flex gap-2 items-center">
            <div className="flex items-center justify-center rounded-full bg-red-700 w-4 h-4">
            <X className=" text-white" size={10} />
            </div>
            <p className="text-sm font-semibold">Aksi gagal</p> 
            </div>
            <p className="text-xs font-normal">{description}</p>
        </div>
    )
    }
    
}