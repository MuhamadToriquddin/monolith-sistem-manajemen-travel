import { z } from "zod";

export const completeFormValidation = z.object({ 
    fee_tagih:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Fee tagih tidak boleh kosong"}),
    mitra_id_tagih:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Mitra tidak boleh kosong"}),
    supir_id:z.coerce.number({message:"Tipe tidak valid"}).min(1).optional(),
});
