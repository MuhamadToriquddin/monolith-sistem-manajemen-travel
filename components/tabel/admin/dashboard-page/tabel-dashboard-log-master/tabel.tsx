"use client";

import { useQuery } from "@tanstack/react-query";
import TableTemplateDashboard from "@/components/reusable/tabel-template/tabel-dashboard";
import { getLogMaster } from "@/action/get-action/get-log-master";
import { columns } from "./column";

export const TabelDashboardLogMaster = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["data-log-master"],
    queryFn: getLogMaster,
  });

  if (!data || isLoading) return <div>Loading...</div>;

  const logData = data.map((item)=>({
    id: item.id,
    method: item.method,
    data_master: item.data_master,
    data_id: item.data_id,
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
