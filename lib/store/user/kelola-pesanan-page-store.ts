import { create } from "zustand"
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel"
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel"

interface ModalKelolaPesananStore {
  isCompleted:boolean,
  isCancelPesanan:boolean,
  isDetail:boolean,
  selectedPesanan:TabelPesananPenumpang | TabelPesananPaket | null,
  pesananId:string | null,
  openCompleted:(item:TabelPesananPenumpang | TabelPesananPaket)=>void,
  openDetail:(item:TabelPesananPenumpang | TabelPesananPaket)=>void,
  openCancel:(id:string)=>void,
  closeCompleted:()=>void,
  closeCancel:()=>void,
  closeDetail:()=>void
}

export const KelolaPesananPenumpangStore = create<ModalKelolaPesananStore>((set) => ({
  isCompleted:false,
  isCancelPesanan:false,
  isDetail:false,
  selectedPesanan: null,
  pesananId:null,
  openCompleted:(item)=>set({isCompleted:true,selectedPesanan:item}),
  openCancel:(id)=>set({isCancelPesanan:true,pesananId:id}),
  openDetail:(item)=>set({isDetail:true,selectedPesanan:item}),
  closeCompleted:()=>set({isCompleted:false,selectedPesanan:null}),
  closeCancel:()=>set({isCancelPesanan:false,pesananId:null}),
  closeDetail:()=>set({isDetail:false,selectedPesanan:null}),
}))

export const KelolaPesananPaketStore = create<ModalKelolaPesananStore>((set) => ({
  isCompleted:false,
  isCancelPesanan:false,
  isDetail:false,
  selectedPesanan: null,
  pesananId:null,
  openCompleted:(item)=>set({isCompleted:true,selectedPesanan:item}),
  openCancel:(id)=>set({isCancelPesanan:true,pesananId:id}),
  openDetail:(item)=>set({isDetail:true,selectedPesanan:item}),
  closeCompleted:()=>set({isCompleted:false,selectedPesanan:null}),
  closeCancel:()=>set({isCompleted:false,pesananId:null}),
  closeDetail:()=>set({isDetail:false,selectedPesanan:null}),
}))