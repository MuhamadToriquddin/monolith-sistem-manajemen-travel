import { create } from "zustand"
import { TabelTotalanSupir } from "@/lib/tipe/tipe-tabel"

interface ModalRiwayatTotalanStore {
  isHapus:boolean,
  isDetail?:boolean,
  totalanId:string | null
  selectedItem?:TabelTotalanSupir | null,
  openHapus:(id:string)=>void,
  closeHapus:()=>void,
  openDetail?:(item:TabelTotalanSupir)=>void,
  closeDetail?:()=>void,
}

export const RiwayatTotalanMitraStore = create<ModalRiwayatTotalanStore>((set) => ({
  isHapus:false,
  totalanId:null,
  openHapus:(id)=>set({isHapus:true,totalanId:id}),
  closeHapus:()=>set({isHapus:false,totalanId:null})
}))

export const RiwayatTotalanSupirStore = create<ModalRiwayatTotalanStore>((set) => ({
  isHapus:false,
  isDetail:false,
  totalanId:null,
  selectedItem:null,
  openHapus:(id)=>set({isHapus:true,totalanId:id}),
  closeHapus:()=>set({isHapus:false,totalanId:null}),
  openDetail:(item)=>set({isDetail:true,selectedItem:item}),
  closeDetail:()=>set({isDetail:false,selectedItem:null})
}))


