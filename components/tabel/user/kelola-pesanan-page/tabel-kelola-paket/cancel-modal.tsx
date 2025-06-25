"use client"

import { DeleteTriggerButton } from "@/components/reusable/button/delete-trigger-button"
import { useState } from "react"
import { AlertModalCancel } from "@/components/reusable/modal/alert-modal"
import { useMutation } from "@tanstack/react-query"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import queryClient from "@/lib/helper-function/queryclient"
import { redirect } from "next/navigation"
import { toast } from "sonner"
import { cancelPesanan } from "@/action/user/kelola-pesanan-page/cancel-pesanan"
import { CancelTriggerButton } from "@/components/reusable/button/cancel-trigger-button"

export function CancelModal({master_id}:{master_id:string}){
    const [open,setOpen] = useState<boolean>(false)
    const mutation = useMutation({
        mutationFn:cancelPesanan,
        onSuccess:(response)=> {
        if(response.status === 200){
            closeEdit()
            queryClient.invalidateQueries({queryKey:["data-pesanan"]}), 
            toast(
            <ResponseToast description={response.message} kode_status={response.status}/>
            )
        } else if(response.status === 401){
            redirect("/login")
        }else if(response.status === 400){ 
            closeEdit()
            toast(
            <ResponseToast description={response.message} kode_status={response.status}/>
            )
        } else{
            closeEdit()
            toast(
            <ResponseToast description={response.message} kode_status={response.status}/>
            )
        }
        }
    })
    function closeEdit (){
        setOpen(false)
    }
    const dataDelete = {
        kode:"pkt",
        pesanan_id:master_id
    }
    const handleCancel = ()=>{
        mutation.mutate(dataDelete)
    }
    const title = `Apakah anda yakin ingin membatalkan pesanan ${master_id}?`
    return(
        <>
            <CancelTriggerButton onClick={()=>setOpen(true)}/>
            <AlertModalCancel
            isOpen={open}
            onClick={handleCancel}
            closeOpen={closeEdit}
            title={title}
            description="Aksi ini akan membatalkan pesanan saat ini!"
            />
        </>
    )
}