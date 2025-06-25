import { z } from "zod";

export const totalanMitraFormValidation = z.object({ 
    mitra_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra tidak boleh kosong"}),
    jenis_bayar: z.string().nonempty({message:"Jenis bayar tidak boleh kosong"}),
    jumlah: z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Jumlah tidak boleh kosong"}),
});