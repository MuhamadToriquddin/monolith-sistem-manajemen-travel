import { ColumnDef } from "@tanstack/react-table";
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel";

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
    { accessorKey: "tipe_perjalanan", header: "Tipe" },
    { accessorKey: "nama_rute", header: "Rute Perjalanan" },
    { accessorKey: "data.nama_penumpang", header: "Nama Penumpang" },
    
  ];