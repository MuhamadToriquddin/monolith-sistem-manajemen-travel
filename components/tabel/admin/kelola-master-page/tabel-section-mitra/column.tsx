import { ColumnDef } from "@tanstack/react-table";
import { TabelMitra } from "@/lib/tipe/tipe-tabel";
import { HapusModal } from "./hapus-modal";
import { EditModal } from "./edit-modal";
import { DetailModal } from "./detail-modal";

export const columns: ColumnDef<TabelMitra>[] = [
   { accessorKey: "nama_mitra", header: "Nama Mitra" },
    { accessorKey: "nomor_telp", header: "Nomor Telpon" },
    { accessorKey: "fee", header: "Fee",
        cell:({row})=>{
            const raw = row.original.fee
              return (
                <div className={raw < 0 ? "text-red-600" : raw > 0? "text-green-600":"text-foreground"}>
                Rp. {Math.abs(raw).toLocaleString()}
                </div>
            );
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
        const nama = row.original.nama_mitra
        return master_id !== 1 ? (
            <div className="grid grid-cols-2 place-items-center">
                <EditModal selectedMaster={item}/>
                <HapusModal master_id={master_id} nama={nama}/>
            </div>
        ):(
            <div className="py-2 h-full ">
                <EditModal selectedMaster={item}/>
            </div>
        );
        
        },
    }
  ];