import { ColumnDef } from "@tanstack/react-table";
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel";
import { Eye } from "lucide-react";
import { HapusModal } from "./hapus-modal";
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel";
import { TabelTotalanSupir } from "@/lib/tipe/tipe-tabel";
import { TabelTotalanMitra } from "@/lib/tipe/tipe-tabel";

export const columns: ColumnDef<TabelTotalanMitra>[] = [
    { accessorKey: "created_at", header: "Tanggal Totalan",
        cell:({row})=>{
            const raw = row.original.created_at
            const date = new Date(raw)
            return date.toLocaleDateString("id-ID")
        }
        },
    { accessorKey: "nama_mitra", header: "Nama Mitra" },
    { accessorKey: "jenis_bayar", header: "Jenis Bayar" },
    { accessorKey: "jumlah", header: "Jumlah Pembayaran" },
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