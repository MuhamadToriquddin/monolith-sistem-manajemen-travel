import { ColumnDef } from "@tanstack/react-table";
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel";
import { Eye } from "lucide-react";
import { HapusModal } from "./hapus-modal";
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel";
import { TabelTotalanSupir } from "@/lib/tipe/tipe-tabel";

export const columns: ColumnDef<TabelTotalanSupir>[] = [
    { accessorKey: "created_at", header: "Tanggal Totalan",
        cell:({row})=>{
            const raw = row.original.created_at
            const date = new Date(raw)
            return date.toLocaleDateString("id-ID")
        }
        },
    { accessorKey: "nama_supir", header: "Nama Supir" },
    { accessorKey: "laba_kotor", header: "Laba Kotor" },
    { accessorKey: "laba_bersih", header: "Laba Bersih" },
    { accessorKey: "gaji_supir", header: "Gaji Supir" },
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