import { z } from "zod";

export const completeSkemaValidation = z.object({ 
    pesanan_id:z.string().nonempty({message:"Pesanan tidak boleh kosong"}),
    fee_bayar:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Fee bayar tidak boleh kosong"}),
    mitra_id_bayar:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra tidak boleh kosong"}),
    fee_tagih:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Fee tagih tidak boleh kosong"}),
    mitra_id_tagih:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra tidak boleh kosong"}),
    supir_id:z.coerce.number({message:"Tipe tidak valid"}).min(1).optional(),
    total_harga:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Total harga tidak boleh kosong"}),
});
