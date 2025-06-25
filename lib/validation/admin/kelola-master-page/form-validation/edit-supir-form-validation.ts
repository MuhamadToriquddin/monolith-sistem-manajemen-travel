import { z } from "zod";

export const editSupirFormValidation = z.object({ 
    nama_supir: z.string().nonempty({message:"Nama driver tidak boleh kosong"}),
    nomor_telp: z.string().max(15,{message:"nomor maksimal 15 angka"}).nonempty({message:"Nomor telp tidak boleh kosong"}),
    alamat: z.string().nonempty({message:"Alamat tidak boleh kosong"}),
});