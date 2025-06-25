"use client"

import { DeleteTriggerButton } from "@/components/reusable/button/delete-trigger-button"
import { useState } from "react"
import { AlertModal } from "@/components/reusable/modal/alert-modal"
import { useMutation } from "@tanstack/react-query"
import { ResponseToast } from "@/components/reusable/toast/response-toast"
import queryClient from "@/lib/helper-function/queryclient"
import { redirect } from "next/navigation"
import { toast } from "sonner"
import { cancelPesanan } from "@/action/user/kelola-pesanan-page/cancel-pesanan"
import { deleteTotalan } from "@/action/user/riwayat-totalan-page/delete-totalan"
import { deleteLog } from "@/action/admin/kelola-log-page/delete-log"


export function HapusModal({master_id}:{master_id:number}){
    const [open,setOpen] = useState<boolean>(false)
    const mutation = useMutation({
        mutationFn:deleteLog,
        onSuccess:(response)=> {
        if(response.status === 200){
            closeEdit()
            queryClient.invalidateQueries({queryKey:["data-log-totalan"]}), 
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
        kode:"logtotalan",
        log_id:master_id
    }
    const handleDelete = ()=>{
        mutation.mutate(dataDelete)
    }
    const title = `Apakah anda yakin ingin menghapus totalan ini?`
    return(
        <>
            <DeleteTriggerButton onClick={()=>setOpen(true)}/>
            <AlertModal
            isOpen={open}
            onClick={handleDelete}
            closeOpen={closeEdit}
            title={title}
            description="Aksi ini akan menghapus permanen data dari database!"
            />
        </>
    )
}