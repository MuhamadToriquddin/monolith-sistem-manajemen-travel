"use client";

import { TabelTotalanMitra } from "@/lib/tipe/tipe-tabel";
import { TabelTotalanSupir } from "@/lib/tipe/tipe-tabel";
import { arrayTabelTotalanMitraValidation } from "@/lib/validation/tabel-validation/totalan-mitra";
import { arrayTabelTotalanSupirValidation } from "@/lib/validation/tabel-validation/totalan-supir";
import { getTotalanMitra } from "@/action/get-action/get-totalan";
import { getTotalanSupir } from "@/action/get-action/get-totalan";
import { columns } from "./column";
import TableTemplate from "@/components/reusable/tabel-template/tabel-template";
import { useQuery } from "@tanstack/react-query";
import { getPesanan } from "@/action/get-action/get-pesanan";
import { useEffect, useState } from "react";
import TableTemplateDashboard from "@/components/reusable/tabel-template/tabel-dashboard";
import { arrayTabelPaketValidation } from "@/lib/validation/tabel-validation/tabel-paket";
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel";

export const TabelRiwayatTotalanMitra = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["data-totalan-mitra"],
    queryFn: getTotalanMitra,
  });
  const [item,setItem] = useState<TabelTotalanMitra[]>([])
  useEffect(()=>{
    const rawData = async ()=>{
      if (!data || isLoading) return <div>Loading...</div>;

      
        
        const result = arrayTabelTotalanMitraValidation.safeParse(data)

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
      filterableColumns={["nama_mitra"]} 
      defaultSorting={{id:"created_at",desc:false}}
      />
      )}
      
    </>
    
  );
};
