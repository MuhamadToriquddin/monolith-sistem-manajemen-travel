"use client"

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

interface Props {
  handleJenisData:(jenis:string)=>void,
  handleRentangWaktu:(rentang:number)=>void,
  rentangWaktu:number,
  jenisData:string
}

export function FilterLaporan({
  handleJenisData,
  handleRentangWaktu,
  rentangWaktu,
  jenisData
}: Props) {
  const pilihanData = ["pesanan", "totalan"];
  const pilihanRentang = [
    { label: "7 Hari", value: "7" },
    { label: "14 Hari", value: "14" },
    { label: "30 Hari", value: "30" },
  ];

  return (
    <div className="flex gap-4">
      <div>
        <p className="group-focus-within:text-primary text-xs mb-1">
          Pilih jenis data
        </p>

        <Select
          value={jenisData}
          onValueChange={(val) => {
            handleJenisData(val)
          }}
        >
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Pilih jenis data" />
          </SelectTrigger>
          <SelectContent>
            {pilihanData.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <p className="group-focus-within:text-primary text-xs mb-1">
          Pilih rentang waktu
        </p>

        <Select
          value={String(rentangWaktu)}
          onValueChange={(val) => {
            handleRentangWaktu(Number(val))
          }}
        >
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Pilih rentang waktu" />
          </SelectTrigger>
          <SelectContent>
            {pilihanRentang.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
