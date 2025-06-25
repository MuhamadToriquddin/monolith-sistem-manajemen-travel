export interface laporanPesanan{
    id:string,
    tanggal_berangkat:string,
    nama_rute:string,
    nama_mitra:string,
    fee:number,
    status:string,
    jenis_pesanan:string,
    total_harga:number,
    created_at:string
}
export interface laporanTotalanMitra{
      id: string,
      nama_mitra:string,
      jenis_bayar: string,
      jumlah: number,
      created_at: string
}

export interface laporanTotalanSupir{
    id: string,
    nama_supir:string,
    laba_kotor: number,
    gaji_supir: number,
    laba_bersih:number,
    created_at: string
}