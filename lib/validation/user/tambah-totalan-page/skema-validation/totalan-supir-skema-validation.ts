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

export const totalanSupirSkemaValidation = z.object({
  supir_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Supir kosong"}),
  dana_masuk: z.array(danaMasuk,{message:"Dana masuk kosong"}),
  dana_keluar: z.array(danaKeluar,{message:"dana keluar kosong"}),
  laba_kotor: z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Laba kotor kosong"}),
  laba_bersih: z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Laba bersih kosong"}),
  gaji_supir: z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Gaji supir kosong"}),
});
