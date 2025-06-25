import { ColumnDef } from "@tanstack/react-table";
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel";
import { Eye } from "lucide-react";
import { CompleteModal } from "./complete-modal";
import { CancelModal } from "./cancel-modal";
import { DetailModal } from "./detail-modal";

export const columns: ColumnDef<TabelPesananPenumpang>[] = [
    {
      accessorKey: "tanggal_berangkat",
      header: "Tanggal Berangkat",
      cell: ({ row }) => {
        const date = row.original.tanggal_berangkat;
        return new Date(date).toLocaleDateString("id-ID");
      },
    },
    { accessorKey: "data.jam_berangkat", header: "Jam Berangkat" },
    {
    header: "Nama Penumpang",
    accessorFn: (row) => row.data?.nama_penumpang ?? "-",
    id: "nama_penumpang",
    },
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
          <div className="grid grid-cols-2 place-items-center">
              <CompleteModal selectedMaster={item}/>
              <CancelModal master_id={master_id}/>
          </div>
      )
      
      },
  }
    
  ];