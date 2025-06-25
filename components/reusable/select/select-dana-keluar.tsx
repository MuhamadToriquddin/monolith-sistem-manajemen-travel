"use client";

import {
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Trash2, Plus } from "lucide-react";
import { Control, useFormContext } from "react-hook-form";
import { useState } from "react";
import { useWatch } from "react-hook-form";
import { validationNumberInput } from "@/lib/helper-function/validation-number-input";

type Option = {
  value: string;
  total_harga: number;
};

interface Props {
  control: Control<any>;
  name: string;
  label: string;
}

export function FormSelectDanaKeluar({
  control,
  name,
  label,
}: Props) {
  const { setValue } = useFormContext();
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const [selectedHarga, setSelectedHarga] = useState<number | null>(null)
  

  const currentList: Option[] = useWatch({name,control}) || [];
  console.log(currentList)

  const handleNumberInput = (value:string)=>{
    const number = validationNumberInput(value)
    if (isNaN(Number(number))) return

    setSelectedHarga(Number(number))
  }

  const handleAdd = () => {
    if (!selectedValue || !selectedHarga) return;

    const alreadyExists = currentList.some(
      (item) => item.value === selectedValue
    );
    if (alreadyExists) return;

    setValue(name, [...currentList, {value:selectedValue,total_harga:selectedHarga}]);
    setSelectedValue(null);
    setSelectedHarga(null)
  };

  const handleRemove = (value: string) => {
    const updatedList = currentList.filter((item) => item.value !== value);
    setValue(name, updatedList);
  };

  return (
    <FormItem className="grid gap-3">
      <div className="grid  gap-2">
        <FormLabel>{label}</FormLabel>
        <div className="flex gap-2">
          <Input placeholder="Nama pengeluaran" onChange={(e)=>setSelectedValue(e.target.value)} value={selectedValue ?? ""}/>
          <Input placeholder="Total harga" 
          onChange={(e)=>handleNumberInput(e.target.value)} 
          value={selectedHarga ?? ""}/>
          <Button type="button" onClick={handleAdd} className="w-8 h-8 p-0">
            <Plus />
          </Button>
        </div>
        {currentList.length > 0 && (
          <div className="space-y-2 grid grid-cols-3 gap-2 ">
            {currentList.map((item) => {
              const label = item.value
              return (
                <div
                key={item.value}
                className="flex items-center justify-between border rounded px-3 py-2 bg-white shadow-sm"
                >
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {label}
                    </p>
                    <p className="text-xs text-gray-500">
                      Rp {item.total_harga.toLocaleString()}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemove(item.value)}
                    className="hover:bg-gray-100"
                  >
                    <Trash2 className="w-4 h-4 text-gray-400" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <FormMessage />
    </FormItem>
  );
}
