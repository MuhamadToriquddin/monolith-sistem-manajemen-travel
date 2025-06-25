import { ColumnDef } from "@tanstack/react-table";
import { TabelSupir } from "@/lib/tipe/tipe-tabel";
import { EditModal } from "./edit-modal";
import { HapusModal } from "./hapus-modal";

export const columns: ColumnDef<TabelSupir>[] = [
   { accessorKey: "nama_supir", header: "Nama Supir" },
    { accessorKey: "nomor_telp", header: "Nomor Telpon" },
    { accessorKey: "alamat", header: "Alamat" },
    { accessorKey: "order_selesai", header: "Order Selesai",
        cell:({row})=>{
            const raw = row.original.order_selesai
            if(raw === 0 || raw === undefined || raw === null){
                return 0
            }
            return raw
        }
        },
    { accessorKey: "created_at", header: "Tanggal Dibuat",
        cell:({row})=>{
            const raw = row.original.created_at
            const date = new Date(raw)
            return date.toLocaleDateString("id-ID")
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
        const nama = row.original.nama_supir
        return (
            <div className="grid grid-cols-2 place-items-center">
                <EditModal selectedMaster={item}/>
                <HapusModal master_id={master_id} nama={nama}/>
            </div>
        );
        
        },
    }
  ];