import { z } from "zod";

export const pesananPenumpangFormValidation = z.object({ 
    tanggal_berangkat:z.string().nonempty({message:"Tanggal berangkat tidak boleh kosong"}),
    mitra_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra tidak boleh kosong"}),
    tipe_perjalanan:z.string().nonempty({message:"Tipe perjalanan tidak boleh kosong"}),
    rute_id:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Rute tidak boleh kosong"}),
    fee_bayar:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Fee tidak boleh kosong"}),
    data:z.object({
        nama_penumpang:z.string().nonempty({message:"Nama penumpang tidak boleh kosong"}),
        nomor_telp:z.string().nonempty({message:"Nomor telp tidak boleh kosong"}),
        alamat_jemput:z.string().nonempty({message:"Alamat jemput tidak boleh kosong"}),
        alamat_tujuan:z.string().nonempty({message:"Alamat tujuan tidak boleh kosong"}),
        jam_berangkat:z.string().nonempty({message:"Jam berangkat tidak boleh kosong"})
    }),
    jumlah:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Jumlah tidak boleh kosong"}),
    harga:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Harga tidak boleh kosong"}),
    potongan_harga:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Diskon tidak boleh kosong"}),
});
