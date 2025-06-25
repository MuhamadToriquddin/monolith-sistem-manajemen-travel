import { ColumnDef } from "@tanstack/react-table";
import { TabelLogTotalan } from "@/lib/tipe/tipe-tabel";
import { StatusBadge } from "@/components/reusable/badge/status-badge";
import { MethodBadge } from "@/components/reusable/badge/method-badge";
import { HapusModal } from "./hapus-modal";
export const columns: ColumnDef<TabelLogTotalan>[] = [
    {
      accessorKey: "created_at",
      header: "Tanggal Dibuat",
      cell: ({ row }) => {
        const date = row.original.created_at;
        return new Date(date).toLocaleDateString("id-ID");
      },
    },
    { accessorKey: "method", header: "Method",
        cell:({row})=>{
            const method = row.original.method
             return <MethodBadge method={method} />
        }
     },
    { accessorKey: "jenis_totalan", header: "Jenis Totalan" },
    { accessorKey: "totalan_id", header: "Id Totalan" },
    { accessorKey: "status", header: "Status",
        cell:({row})=>{
            const status = row.original.status
            return <StatusBadge status={status} />
        }
     },
    { accessorKey: "nama_user", header: "Nama User" },
    {
                  id: "actions",
                  header:()=>(
                  <div className="text-center">Aksi</div>
                  ),
                  cell: ({ row }) => {
                  const item = row.original
                  const master_id = row.original.id
                
                  return (
                      <div className="grid place-items-center">
                          <HapusModal master_id={master_id}/>
                      </div>
                  )
                  
                  },
              }
  ];