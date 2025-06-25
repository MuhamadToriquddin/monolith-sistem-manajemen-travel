"use client"

import FormModal from "@/components/reusable/modal/form-modal"
import { EditTriggerButton } from "@/components/reusable/button/edit-trigger-button"
import FormModalMitraEdit from "@/components/form/admin/kelola-master-page/modal-edit-mitra"
import { DetailTriggerButton } from "@/components/reusable/button/detail-trigger-button"
import { useState } from "react"
import FormModalMitraDetail from "@/components/form/admin/kelola-master-page/modal-detail-mitra"
import { TabelMitra } from "@/lib/tipe/tipe-tabel"


export function DetailModal({selectedMaster}:{selectedMaster:TabelMitra}){
    const [open,setOpen] = useState<boolean>(false)
    const closeEdit = ()=>{
        setOpen(false)
    }
    const title = `Detail Rute "${selectedMaster.nama_mitra}"`
    return(
        <>
            <DetailTriggerButton onClick={()=>setOpen(true)}/>
            <FormModal
            isOpen={open}
            closeOpen={setOpen}
            title={title}
            description="Berikut adalah informasi lengkap dari data yang dipilih"
            form={<FormModalMitraDetail closeEdit={closeEdit} selectedMaster={selectedMaster}/>}
            />
        </>
    )
}