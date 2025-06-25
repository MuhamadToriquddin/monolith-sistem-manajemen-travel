import { z } from "zod";

const danaMasuk = z.object({
  value: z.coerce.number().min(0),
  total_harga: z.coerce.number().min(0),
  label: z.string()
});

const danaKeluar = z.object({
  value: z.string(),
  total_harga: z.coerce.number().min(0),
});

export const totalanSupirFormValidation = z.object({
  supir_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Supir tidak boleh kosong"}),
  dana_masuk: z.array(danaMasuk,{message:"Dana masuk tidak boleh kosong"}),
  dana_keluar: z.array(danaKeluar,{message:"dana keluar tidak boleh kosong"}),
  gaji_supir: z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Gaji supir tidak boleh kosong"}),
});
