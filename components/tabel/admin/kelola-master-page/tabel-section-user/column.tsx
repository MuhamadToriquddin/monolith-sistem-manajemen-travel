import { ColumnDef } from "@tanstack/react-table";
import { TabelSupir } from "@/lib/tipe/tipe-tabel";
import { TabelUser } from "@/lib/tipe/tipe-tabel";
import { EditModal } from "./edit-modal";
import { HapusModal } from "./hapus-modal";

export const columns: ColumnDef<TabelUser>[] = [
   { accessorKey: "username", header: "Username" },
   { accessorKey: "role", header: "Role" },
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
        const master_id = row.original.username
        return (
            <div className="grid grid-cols-2 place-items-center">
                <EditModal selectedMaster={item}/>
                <HapusModal master_id={master_id}/>
            </div>
        );
        
        },
    }
  ];