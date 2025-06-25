import { create } from "zustand"
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel"
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel"

interface ModalRiwayatPesananStore {
  isHapus:boolean,
  isDetail:boolean,
  selectedPesanan:TabelPesananPenumpang | TabelPesananPaket | null,
  pesananId:string | null,
  openDetail:(item:TabelPesananPenumpang | TabelPesananPaket)=>void,
  openHapus:(id:string)=>void,
  closeDetail:()=>void,
  closeHapus:()=>void
}

export const RiwayatPesananPenumpangStore = create<ModalRiwayatPesananStore>((set) => ({
  isHapus:false,
  isDetail:false,
  selectedPesanan: null,
  pesananId:null,
  openHapus:(id)=>set({isHapus:true,pesananId:id}),
  openDetail:(item)=>set({isDetail:true,selectedPesanan:item}),
  closeHapus:()=>set({isHapus:false,pesananId:null}),
  closeDetail:()=>set({isDetail:false,selectedPesanan:null}),
}))

export const RiwayatPesananPaketStore = create<ModalRiwayatPesananStore>((set) => ({
  isHapus:false,
  isDetail:false,
  selectedPesanan: null,
  pesananId:null,
  openHapus:(id)=>set({isHapus:true,pesananId:id}),
  openDetail:(item)=>set({isDetail:true,selectedPesanan:item}),
  closeHapus:()=>set({isHapus:false,pesananId:null}),
  closeDetail:()=>set({isDetail:false,selectedPesanan:null}),
}))