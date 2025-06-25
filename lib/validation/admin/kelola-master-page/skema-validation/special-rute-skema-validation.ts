import { z } from "zod";

export const specialRuteValidation = z.object({ 
    id:z.number(),
    nama_rute:z.string(),
    jarak:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Jarak rute tidak boleh kosong"}),
    durasi: z.string().nonempty({message:"Durasi tidak boleh kosong"}),
    harga_paket:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Harga paket tidak boleh kosong"}),
    harga_penumpang:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Harga penumpang tidak boleh kosong"}),
    harga_drop:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Harga drop tidak boleh kosong"})
});
