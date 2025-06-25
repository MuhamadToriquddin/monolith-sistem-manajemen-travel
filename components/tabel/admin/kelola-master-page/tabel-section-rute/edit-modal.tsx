"use client"

import FormModal from "@/components/reusable/modal/form-modal"
import { EditTriggerButton } from "@/components/reusable/button/edit-trigger-button"
import FormModalMitraEdit from "@/components/form/admin/kelola-master-page/modal-edit-mitra"
import FormModalRuteEdit from "@/components/form/admin/kelola-master-page/modal-edit-rute"
import { useState } from "react"
import { TabelMitra } from "@/lib/tipe/tipe-tabel"
import { TabelRute } from "@/lib/tipe/tipe-tabel"


export function EditModal({selectedMaster}:{selectedMaster:TabelRute}){
    const [open,setOpen] = useState<boolean>(false)
    const closeEdit = ()=>{
        setOpen(false)
    }
    const title = `Edit Rute "${selectedMaster.nama_rute}"`
    return(
        <>
            <EditTriggerButton onClick={()=>setOpen(true)}/>
            <FormModal
            isOpen={open}
            closeOpen={setOpen}
            title={title}
            description="Perbarui informasi yang diperlukan pada data ini. Setelah selesai, klik simpan untuk menyimpan perubahan"
            form={<FormModalRuteEdit closeEdit={closeEdit} selectedMaster={selectedMaster}/>}
            />
        </>
    )
}