"use client";

import { TabelTotalanSupir } from "@/lib/tipe/tipe-tabel";
import { arrayTabelTotalanSupirValidation } from "@/lib/validation/tabel-validation/totalan-supir";
import { getTotalanSupir } from "@/action/get-action/get-totalan";
import { columns } from "./column";
import TableTemplate from "@/components/reusable/tabel-template/tabel-template";
import { useQuery } from "@tanstack/react-query";
import { getPesanan } from "@/action/get-action/get-pesanan";
import { useEffect, useState } from "react";
import TableTemplateDashboard from "@/components/reusable/tabel-template/tabel-dashboard";
import { arrayTabelPaketValidation } from "@/lib/validation/tabel-validation/tabel-paket";
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel";

export const TabelRiwayatTotalanSupir = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["data-totalan-supir"],
    queryFn: getTotalanSupir,
  });
  const [item,setItem] = useState<TabelTotalanSupir[]>([])
  useEffect(()=>{
    const rawData = async ()=>{
      if (!data || isLoading) return <div>Loading...</div>;

      const rawPaket = data
      .map((item) => ({
              id: item.id,
              supir_id:item.supir_id,
              nama_supir:item.nama_supir,
              dana_masuk:item.dana_masuk,
              dana_keluar:item.dana_keluar,
              laba_kotor:item.laba_kotor,
              laba_bersih:item.laba_bersih,
              gaji_supir:item.gaji_supir,
              created_at: String(item.created_at),
          }));
        
        const result = arrayTabelTotalanSupirValidation.safeParse(rawPaket)

        if (result.success) {
          setItem(result.data);
        } else {
          setItem([]); 
        }
    }
    rawData()
  },[data])
  
  return (
    <>
      {isLoading?(
              <div>Loading</div>
      ):(
      <TableTemplate 
      data={item ?? []} 
      columns={columns} 
      filterableColumns={["nama_supir"]} 
      defaultSorting={{id:"created_at",desc:false}}
      />
      )}
      
    </>
    
  );
};
