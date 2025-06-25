import { TemplateLaporan } from "@/components/reusable/laporan/template-laporan";
import { columns } from "./column";
import { laporanPesanan } from "@/lib/tipe/tipe-laporan";
import { subDays,format } from "date-fns";

interface laporanPesananProps {
    rentang:number,
    data:laporanPesanan[]
}

export const LaporanPesanan = ({rentang,data}:laporanPesananProps)=>{
    const today = new Date()
    const tanggal_awal = format(subDays(today,rentang-1),'yyyy-MM-dd')
    const tanggal_akhir = format(today,'yyyy-MM-dd')
    return(
        <TemplateLaporan
        title="Laporan Pesanan"
        jenis_laporan="Pesanan"
        columns={columns}
        tanggal_awal={tanggal_awal}
        tanggal_akhir={tanggal_akhir}
        data={data}
        />
    )
}