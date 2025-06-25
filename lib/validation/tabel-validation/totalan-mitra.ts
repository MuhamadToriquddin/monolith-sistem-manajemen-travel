import { z } from "zod";

export const tabelTotalanMitraValidation = z.object({ 
    id: z.string().nonempty({message:"id kosong"}),
    mitra_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra kosong"}),
    nama_mitra: z.string().nonempty({message:"Nama mitra kosong"}),
    jenis_bayar: z.string().nonempty({message:"Jenis bayar kosong"}),
    jumlah: z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Jumlah kosong"}),
    created_at:z.string().nonempty({message:"created at kosong"}),
});


export const arrayTabelTotalanMitraValidation = z.array(tabelTotalanMitraValidation)