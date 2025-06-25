import { create } from "zustand"
import { TabelMitra,TabelRute,TabelSupir,TabelUser } from "@/lib/tipe/tipe-tabel"

interface ModalKelolaMasterStore {
  isHapus:boolean,
  isDetail?:boolean,
  isEdit:boolean,
  selectedMaster:TabelMitra | TabelRute | TabelSupir | TabelUser | null,
  masterId:number | string | null,
  openDetail?:(item:TabelRute)=>void,
  openHapus:(id:number | string)=>void,
  openEdit:(item:TabelMitra | TabelRute | TabelSupir | TabelUser)=>void,
  closeDetail?:()=>void,
  closeHapus:()=>void,
  closeEdit:()=>void
}

export const CobaKelolaMasterSupirStore = create<ModalKelolaMasterStore>((set) => ({
  isHapus:false,
  isEdit:false,
  selectedMaster: null,
  masterId:null,
  openHapus:(id)=>set({isHapus:true,masterId:id}),
  openEdit:(item)=>set({isEdit:true,selectedMaster:item}),
  closeHapus:()=>set({isHapus:false,masterId:null}),
  closeEdit:()=>set({isEdit:false}),
}))
