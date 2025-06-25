import { z } from "zod";

export const editMitraFormValidation = z.object({ 
    nama_mitra: z.string().nonempty({message:"Nama mitra tidak boleh kosong"}),
    nomor_telp: z.string().max(15,{message:"nomor maksimal 15 angka"}).nonempty({message:"Nomor telp tidak boleh kosong"}),
    alamat: z.string().nonempty({message:"Alamat tidak boleh kosong"}),
    nomor_rekening: z.string().nonempty({message:"Nomor rekening tidak boleh kosong"}),
});