"use client";

import { arrayTabelPenumpangValidation } from "@/lib/validation/tabel-validation/tabel-penumpang";
import { columns } from "./column";
import { useQuery } from "@tanstack/react-query";
import { getPesanan } from "@/action/get-action/get-pesanan";
import { useEffect, useState } from "react";
import TableTemplateDashboard from "@/components/reusable/tabel-template/tabel-dashboard";
import TableTemplate from "@/components/reusable/tabel-template/tabel-template";
import { arrayTabelPaketValidation } from "@/lib/validation/tabel-validation/tabel-paket";
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel";

export const TabelKelolaPesananPaket = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["data-pesanan"],
    queryFn: getPesanan,
  });
  const [paket,setPaket] = useState<TabelPesananPaket[]>([])
  useEffect(()=>{
    const rawData = async ()=>{
      if (!data || isLoading) return <div>Loading...</div>;

      const rawPaket = data
        .filter(
          (item) =>
            item.jenis_pesanan === "paket" && item.status === "uncompleted"
        )
        .map((item) => ({
          id: item.id,
          jenis_pesanan: item.jenis_pesanan,
          tanggal_berangkat: String(item.tanggal_berangkat),
          mitra_id: item.mitra_id,
          nama_mitra: item.mitra.nama_mitra,
          tipe_perjalanan: item.tipe_perjalanan,
          rute_id: item.rute_id,
          nama_rute: item.rute.nama_rute,
          fee_bayar: item.fee_bayar,
          status: item.status,
          data: item.data,
          jumlah: item.jumlah,
          harga: item.harga,
          potongan_harga: item.potongan_harga,
          total_harga: item.total_harga,
          created_at: String(item.created_at),
        }));
        
        const result = arrayTabelPaketValidation.safeParse(rawPaket)

        if (result.success) {
          setPaket(result.data);
        } else {
          setPaket([]); 
        }
    }
    rawData()
  },[data])
  
  return (
    <>
      <TableTemplate 
      data={paket ?? []} 
      columns={columns} 
      filterableColumns={["data.nama_penumpang"]} 
      defaultSorting={{id:"tanggal_berangkat",desc:false}}
      />
      
    </>
    
  );
};
