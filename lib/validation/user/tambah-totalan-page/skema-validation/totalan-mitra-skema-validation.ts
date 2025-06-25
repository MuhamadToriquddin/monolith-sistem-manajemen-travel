import { z } from "zod";

export const totalanMitraSkemaValidation = z.object({ 
    mitra_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra kosong"}),
    jenis_bayar: z.string().nonempty({message:"Jenis bayar kosong"}),
    jumlah: z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Jumlah kosong"}),
});