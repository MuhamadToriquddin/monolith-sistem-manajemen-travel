"use client";

import { useQuery } from "@tanstack/react-query";
import TableTemplateDashboard from "@/components/reusable/tabel-template/tabel-dashboard";
import { getLogPesanan } from "@/action/get-action/get-log-pesanan";
import { columns } from "./column";

export const TabelDashboardLogPesanan = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["data-log-pesanan"],
    queryFn: getLogPesanan,
  });

  if (!data || isLoading) return <div>Loading...</div>;

  const logData = data.map((item)=>({
    id: item.id,
    method: item.method,
    jenis_pesanan: item.jenis_pesanan,
    pesanan_id: item.pesanan_id,
    status: item.status,
    nama_user: item.nama_user,
    deskripsi: item.deskripsi,
    created_at: String(item.created_at)
  })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()) 
  .slice(0, 3);
    

  
  return (
    <TableTemplateDashboard
      data={logData}
      columns={columns}
    />
  );
};
