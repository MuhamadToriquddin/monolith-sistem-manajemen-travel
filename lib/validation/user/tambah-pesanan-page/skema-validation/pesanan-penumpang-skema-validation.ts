import { z } from "zod";

export const pesananPenumpangSkemaValidation = z.object({ 
    tanggal_berangkat:z.string().nonempty({message:"Tanggal berangkat kosong"}),
    mitra_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra kosong"}),
    jenis_pesanan:z.string().nonempty({message:"Jenis pesanan kosong"}),
    tipe_perjalanan:z.string().nonempty({message:"Tipe perjalanan kosong"}),
    rute_id:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Rute kosong"}),
    fee_bayar:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Fee kosong"}),
    data:z.object({
        nama_penumpang:z.string().nonempty({message:"Nama penumpang kosong"}),
        nomor_telp:z.string().nonempty({message:"Nomor telp kosong"}),
        alamat_jemput:z.string().nonempty({message:"Alamat jemput kosong"}),
        alamat_tujuan:z.string().nonempty({message:"Alamat tujuan kosong"}),
        jam_berangkat:z.string().nonempty({message:"Jam berangkat kosong"})
    }),
    jumlah:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Jumlah kosong"}),
    harga:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Harga kosong"}),
    potongan_harga:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Diskon kosong"}),
    total_harga:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Total harga kosong"}),
});
