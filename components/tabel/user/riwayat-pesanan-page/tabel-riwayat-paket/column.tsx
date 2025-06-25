import { ColumnDef } from "@tanstack/react-table";
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel";
import { Eye } from "lucide-react";
import { HapusModal } from "./hapus-modal";
import { TabelPesananPaket } from "@/lib/tipe/tipe-tabel";
import { StatusBadgePesanan } from "@/components/reusable/badge/status-badge";
import { DetailModal } from "./detail-modal";

export const columns: ColumnDef<TabelPesananPaket>[] = [
    {
      accessorKey: "tanggal_berangkat",
      header: "Tanggal Berangkat",
      cell: ({ row }) => {
        const date = row.original.tanggal_berangkat;
        return new Date(date).toLocaleDateString("id-ID");
      },
    },
    { accessorKey: "status", header: ()=>{
        return(
            <div className="text-center">Status</div>
        )
    },
        cell:({row})=>{
            const status = row.original.status
            return(
                <div className="flex items-center justify-center">
                    <StatusBadgePesanan status={status}/>
                </div>
                
            )
        }
    
    },
    { accessorKey: "data.nama_penerima", header: "Nama Penerima" },
    { accessorKey: "nama_rute", header: "Rute Perjalanan" },
    {
                id:"detail",
                header:()=>(
                <div className="text-center">Aksi</div>
                ),
                cell:({row})=>{
                    const data = row.original
                    return (
                        <DetailModal selectedMaster={data}/>
                    )
                }
            },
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