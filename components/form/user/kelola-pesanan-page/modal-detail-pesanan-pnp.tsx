'use client'

import { CloseButton } from "@/components/reusable/button/close-button"
import { TabelPesananPenumpang } from "@/lib/tipe/tipe-tabel"
import { ReactNode } from "react"
import { StatusBadgePesanan } from "@/components/reusable/badge/status-badge"

export default function FormModalPesananPenumpangDetail({
  closeEdit,
  selectedMaster,
}: {
  closeEdit: () => void
  selectedMaster: TabelPesananPenumpang
}) {
  const date = new Date(selectedMaster.created_at)

  const detailFields: [string, string | number | (()=>ReactNode)][] = [
    ["Id Pesanan", selectedMaster.id],
    ["Tanggal Berangkat", selectedMaster.tanggal_berangkat],
    ["Rute", selectedMaster.nama_rute],
    ["Order Dari", selectedMaster.nama_mitra],
    ["Fee", selectedMaster.fee_bayar],
    ["Jenis Pesanan", selectedMaster.jenis_pesanan],
    ["Tipe Perjalanan", selectedMaster.tipe_perjalanan],
    ["Status",()=> <StatusBadgePesanan status={selectedMaster.status}/>],
    ["Nama Penumpang", selectedMaster.data.nama_penumpang],
    ["Nomor Telp", selectedMaster.data.nomor_telp],
    ["Jam Berangkat", selectedMaster.data.jam_berangkat],
    ["Alamat Jemput", selectedMaster.data.alamat_jemput],
    ["Alamat Tujuan", selectedMaster.data.alamat_tujuan],
    ["Jumlah Penumpang", selectedMaster.jumlah],
    ["Harga", selectedMaster.harga],
    ["Diskon", selectedMaster.potongan_harga],
    ["Total Harga", selectedMaster.total_harga],
    ["Tanggal Dibuat", date.toLocaleDateString()],
  ]

  
  return (
    <div className="w-full">
      <table className="w-full text-xs border border-gray-200">
        <tbody>
          {detailFields.map(([label, value]) => (
            <tr key={label} className="border-b border-gray-100">
              <th className="text-left bg-gray-50 p-2 font-medium">{label}</th>
              <td className="bg-gray-50 p-2">{typeof value === "function" ? value() : value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end pt-2">
        <CloseButton onClick={closeEdit} />
      </div>
    </div>
  )
}
