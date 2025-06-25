'use client'

import { CloseButton } from "@/components/reusable/button/close-button"
import { TabelMitra } from "@/lib/tipe/tipe-tabel"

export default function FormModalMitraDetail({
  closeEdit,
  selectedMaster,
}: {
  closeEdit: () => void
  selectedMaster: TabelMitra
}) {
  const date = new Date(selectedMaster.created_at)

  const detailFields: [string, string | number][] = [
    ["Nama Mitra", selectedMaster.nama_mitra],
    ["Nomor Telp", selectedMaster.nomor_telp],
    ["Alamat", selectedMaster.alamat],
    ["Nomor Rekening", selectedMaster.nomor_rekening],
    ["Harga Paket", selectedMaster.fee],
    ["Tanggal Dibuat", date.toLocaleDateString()],
  ]

  return (
    <div className="w-full">
      <table className="w-full text-xs border border-gray-200">
        <tbody>
          {detailFields.map(([label, value], index) => (
            <tr key={index} className="border-b border-gray-100">
              <th className="text-left bg-gray-50 p-2 font-medium">{label}</th>
              <td className="bg-gray-50 p-2">{value}</td>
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
