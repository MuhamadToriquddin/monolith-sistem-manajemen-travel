'use client'

import { CloseButton } from "@/components/reusable/button/close-button"
import { TabelRute } from "@/lib/tipe/tipe-tabel"

export default function FormModalRuteDetail({
  closeEdit,
  selectedMaster,
}: {
  closeEdit: () => void
  selectedMaster: TabelRute
}) {
  const date = new Date(selectedMaster.created_at)

  const detailFields: [string, string | number][] = [
    ["Nama Rute", selectedMaster.nama_rute],
    ["Jarak", selectedMaster.jarak],
    ["Durasi", selectedMaster.durasi],
    ["Harga Penumpang", selectedMaster.harga_penumpang],
    ["Harga Paket", selectedMaster.harga_paket],
    ["Harga Drop", selectedMaster.harga_drop],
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
