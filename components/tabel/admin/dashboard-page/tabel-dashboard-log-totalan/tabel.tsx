"use client";

import { useQuery } from "@tanstack/react-query";
import TableTemplateDashboard from "@/components/reusable/tabel-template/tabel-dashboard";
import { getLogTotalan } from "@/action/get-action/get-log-totalan";
import { columns } from "./column";

export const TabelDashboardLogTotalan = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["data-log-totalan"],
    queryFn: getLogTotalan,
  });

  if (!data || isLoading) return <div>Loading...</div>;

  const logData = data.map((item)=>({
    id: item.id,
    method: item.method,
    jenis_totalan: item.jenis_totalan,
    totalan_id: item.totalan_id,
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
