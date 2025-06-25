"use client"

import FormModal from "@/components/reusable/modal/form-modal"
import { useState } from "react"
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel"
import { CompleteTriggerButton } from "@/components/reusable/button/complete-trigger-button"
import FormPesananPenumpangComplete from "@/components/form/user/kelola-pesanan-page/modal-complete-penumpang"

export function CompleteModal({selectedMaster}:{selectedMaster:TabelPesananPenumpang}){
    const [open,setOpen] = useState<boolean>(false)
    const closeEdit = ()=>{
        setOpen(false)
    }
    const title = `Selesaikan Pesanan "${selectedMaster.id}"`
    return(
        <>
            <CompleteTriggerButton onClick={()=>setOpen(true)}/>
            <FormModal
            isOpen={open}
            closeOpen={setOpen}
            title={title}
            description="Isi informasi yang diperlukan pada data ini. Setelah selesai, klik selesai untuk menyelesaikan pesanan"
            form={<FormPesananPenumpangComplete close={closeEdit} selectedMaster={selectedMaster}/>}
            />
        </>
    )
}