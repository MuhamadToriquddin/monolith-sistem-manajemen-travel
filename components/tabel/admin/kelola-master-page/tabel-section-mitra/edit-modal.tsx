"use client"

import FormModal from "@/components/reusable/modal/form-modal"
import { EditTriggerButton } from "@/components/reusable/button/edit-trigger-button"
import FormModalMitraEdit from "@/components/form/admin/kelola-master-page/modal-edit-mitra"
import { useState } from "react"
import { TabelMitra } from "@/lib/tipe/tipe-tabel"


export function EditModal({selectedMaster}:{selectedMaster:TabelMitra}){
    const [open,setOpen] = useState<boolean>(false)
    const closeEdit = ()=>{
        setOpen(false)
    }
    const title = `Edit Mitra "${selectedMaster.nama_mitra}"`
    return(
        <>
            <EditTriggerButton onClick={()=>setOpen(true)}/>
            <FormModal
            isOpen={open}
            closeOpen={setOpen}
            title={title}
            description="Perbarui informasi yang diperlukan pada data ini. Setelah selesai, klik simpan untuk menyimpan perubahan"
            form={<FormModalMitraEdit closeEdit={closeEdit} selectedMaster={selectedMaster}/>}
            />
        </>
    )
}