import { laporanPesanan } from "@/lib/tipe/tipe-laporan"

interface SimpleColumn<T> {
  header: string;
  accessor: (row: T) => string | number;
};

export const columns: SimpleColumn<laporanPesanan>[] = [
  {
    header: "Tanggal Berangkat",
    accessor: (row) => row.tanggal_berangkat,
  },
  {
    header: "Rute",
    accessor: (row) => row.nama_rute,
  },
  {
    header: "Order Dari",
    accessor: (row) => row.nama_mitra,
  },
  {
    header: "Fee Bayar",
    accessor: (row) => row.fee,
  },
  {
    header: "Status",
    accessor: (row) => row.status,
  },
  {
    header: "Jenis Pesanan",
    accessor: (row) => row.jenis_pesanan,
  },
  {
    header: "Total Harga",
    accessor: (row) => row.total_harga,
  },
  {
    header: "Tanggal Dibuat",
    accessor: (row) => row.created_at,
  },
]