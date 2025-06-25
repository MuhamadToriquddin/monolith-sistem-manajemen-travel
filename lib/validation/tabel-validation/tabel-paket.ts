import { z } from "zod";

export const tabelPaketValidation = z.object({ 
    id:z.string().nonempty({message:"Id kosong"}),
    tanggal_berangkat:z.string().nonempty({message:"Tanggal berangkat kosong"}),
    mitra_id: z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Mitra kosong"}),
    nama_mitra:z.string().nonempty({message:"Nama mitra kosong"}),
    jenis_pesanan:z.string().nonempty({message:"Jenis pesanan kosong"}),
    tipe_perjalanan:z.string().nonempty({message:"Tipe perjalanan kosong"}),
    status:z.string().nonempty({message:"Status kosong"}),
    rute_id:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Rute kosong"}),
    nama_rute:z.string().nonempty({message:"Nama rute kosong"}),
    fee_bayar:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Fee kosong"}),
    data:z.object({
        nama_penerima:z.string().nonempty({message:"Nama penerima kosong"}),
        nomor_telp_penerima:z.string().nonempty({message:"Nomor telp penerima kosong"}),
        nama_pengirim:z.string().nonempty({message:"Nama pengirim kosong"}),
        nomor_telp_pengirim:z.string().nonempty({message:"Nomor telp pengirim kosong"}),
        alamat_tujuan:z.string().nonempty({message:"Alamat tujuan kosong"}),
        jam_berangkat:z.string().nonempty({message:"Jam berangkat kosong"})
    }),
    jumlah:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Jumlah kosong"}),
    harga:z.coerce.number({message:"Tipe tidak valid"}).min(1,{message:"Harga kosong"}),
    potongan_harga:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Diskon kosong"}),
    total_harga:z.coerce.number({message:"Tipe tidak valid"}).min(0,{message:"Total harga kosong"}),
    created_at:z.string().nonempty({message:"Created at kosong"}),
});


export const arrayTabelPaketValidation = z.array(tabelPaketValidation)