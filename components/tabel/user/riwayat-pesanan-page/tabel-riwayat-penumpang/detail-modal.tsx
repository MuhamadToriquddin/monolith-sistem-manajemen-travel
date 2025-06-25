"use client"

import FormModal from "@/components/reusable/modal/form-modal"
import { EditTriggerButton } from "@/components/reusable/button/edit-trigger-button"
import FormModalMitraEdit from "@/components/form/admin/kelola-master-page/modal-edit-mitra"
import { DetailTriggerButton } from "@/components/reusable/button/detail-trigger-button"
import { useState } from "react"
import FormModalPesananPenumpangDetail from "@/components/form/user/kelola-pesanan-page/modal-detail-pesanan-pnp"
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel"


export function DetailModal({selectedMaster}:{selectedMaster:TabelPesananPenumpang}){
    const [open,setOpen] = useState<boolean>(false)
    const closeEdit = ()=>{
        setOpen(false)
    }
    const title = `Detail Pesanan Penumpang "${selectedMaster.id}"`
    return(
        <>
            <DetailTriggerButton onClick={()=>setOpen(true)}/>
            <FormModal
            isOpen={open}
            closeOpen={setOpen}
            title={title}
            description="Berikut adalah informasi lengkap dari data yang dipilih"
            form={<FormModalPesananPenumpangDetail closeEdit={closeEdit} selectedMaster={selectedMaster}/>}
            />
        </>
    )
}