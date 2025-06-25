// Tabel pesanan penumpang
export interface TabelPesananPenumpang {
  id: string;
  jenis_pesanan: string;
  tanggal_berangkat: string;
  mitra_id: number;
  nama_mitra: string;
  tipe_perjalanan: string;
  rute_id: number;
  nama_rute: string;
  fee_bayar: number;
  status: string;
  data: {
    nama_penumpang:string,
    nomor_telp:string,
    alamat_jemput:string,
    alamat_tujuan:string,
    jam_berangkat:string
  };
  jumlah: number;
  harga: number;
  potongan_harga: number;
  total_harga: number;
  created_at: string;
}

// Tabel pesanan paket
export interface TabelPesananPaket {
  id: string;
  jenis_pesanan: string;
  tanggal_berangkat: string;
  mitra_id: number;
  nama_mitra: string;
  tipe_perjalanan: string;
  rute_id: number;
  nama_rute: string;
  fee_bayar: number;
  status: string;
  data: {
    nama_penerima:string,
    nomor_telp_penerima:string,
    nama_pengirim:string,
    nomor_telp_pengirim:string,
    alamat_tujuan:string,
    jam_berangkat:string
  };
  jumlah: number;
  harga: number;
  potongan_harga: number;
  total_harga: number;
  created_at: string;
}

// Tabel totalan supir
interface danaMasuk{
    value: number,
    total_harga: number,
    label: string
}

interface danaKeluar{
    value: string,
    total_harga: number,
}

export interface TabelTotalanSupir {
    id:string,
    supir_id:number,
    nama_supir:string,
    dana_masuk:danaMasuk[],
    dana_keluar:danaKeluar[],
    laba_kotor:number,
    gaji_supir:number,
    laba_bersih:number,
    created_at:string
}

// Tabel totalan mitra
export interface TabelTotalanMitra {
    id:string,
    jenis_bayar:string,
    mitra_id:number,
    nama_mitra:string,
    jumlah:number,
    created_at:string
}

// Tabel rute
export interface TabelRute {
    id:number,
    nama_rute:string,
    jarak:number,
    durasi:string,
    harga_paket:number,
    harga_penumpang:number,
    harga_drop:number,
    created_at:string
}

// Tabel mitra
export interface TabelMitra {
    id:number,
    nama_mitra:string,
    nomor_telp:string,
    alamat:string,
    nomor_rekening:string,
    fee:number,
    created_at:string
}

// Tabel supir
export interface TabelSupir {
    id:number,
    nama_supir:string,
    nomor_telp:string,
    alamat:string,
    order_selesai:number,
    created_at:string
}

// Tabel user
export interface TabelUser {
    username:string,
    role:string,
    created_at:string
}

// Tabel log master
export interface TabelLogMaster {
  id: number;
  method: string;
  data_master: string;
  data_id: number;
  status: string;
  nama_user: string;
  deskripsi: string;
  created_at: string;
}

// Tabel log pesanan
export interface TabelLogPesanan {
  id: number;
  method: string;
  jenis_pesanan: string;
  pesanan_id: string;
  status: string;
  nama_user: string;
  deskripsi: string;
  created_at: string;
}

// Tabel log totalan
export interface TabelLogTotalan {
  id: number;
  method: string;
  jenis_totalan: string;
  totalan_id: string;
  status: string;
  nama_user: string;
  deskripsi: string;
  created_at: string;
}