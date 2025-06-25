import { ColumnDef } from "@tanstack/react-table";
import { TabelRute } from "@/lib/tipe/tipe-tabel";
import { EditModal } from "./edit-modal";
import { HapusModal } from "./hapus-modal";
import { Eye } from "lucide-react";
import { DetailModal } from "./detail-modal";

export const columns: ColumnDef<TabelRute>[] = [
   { accessorKey: "nama_rute", header: "Nama Rute" },
    { accessorKey: "jarak", header: "Jarak Tempuh",
        cell:({row})=>{
            const raw = row.original.jarak
            const jarak = `${raw} km`
            return jarak
        }
        },
    { accessorKey: "durasi", header: "Durasi Perjalanan" },
    { accessorKey: "created_at", header: "Tanggal Dibuat",
        cell:({row})=>{
            const raw = row.original.created_at
            const date = new Date(raw)
            return date.toLocaleDateString("id-ID")
        }
    },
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
        const nama = row.original.nama_rute
        return (
            <div className="grid grid-cols-2 place-items-center">
                <EditModal selectedMaster={item}/>
                <HapusModal master_id={master_id} nama={nama}/>
            </div>
        )
        
        },
    }
  ];