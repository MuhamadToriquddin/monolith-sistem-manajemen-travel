"use client"

import FormModal from "@/components/reusable/modal/form-modal"
import { EditTriggerButton } from "@/components/reusable/button/edit-trigger-button"
import FormModalSupirEdit from "@/components/form/admin/kelola-master-page/modal-edit-supir"
import { useState } from "react"
import { TabelSupir } from "@/lib/tipe/tipe-tabel"


export function EditModal({selectedMaster}:{selectedMaster:TabelSupir}){
    const [open,setOpen] = useState<boolean>(false)
    const closeEdit = ()=>{
        setOpen(false)
    }
    const title = `Edit Supir "${selectedMaster.nama_supir}"`
    return(
        <>
            <EditTriggerButton onClick={()=>setOpen(true)}/>
            <FormModal
            isOpen={open}
            closeOpen={setOpen}
            title={title}
            description="Perbarui informasi yang diperlukan pada data ini. Setelah selesai, klik simpan untuk menyimpan perubahan"
            form={<FormModalSupirEdit closeEdit={closeEdit} selectedMaster={selectedMaster}/>}
            />
        </>
    )
}