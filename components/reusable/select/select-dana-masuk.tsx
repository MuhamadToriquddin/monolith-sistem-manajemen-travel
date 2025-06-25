"use client";

import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2, Plus } from "lucide-react";
import { Controller, Control, useFormContext } from "react-hook-form";
import { useState } from "react";
import { useWatch } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { getHandle } from "@/action/get-action/get-handle";

type Option = {
  value: string;
  total_harga: number;
  label:string
};

interface Props {
  control: Control<any>;
  name: string;
  label: string;
  supir?:number,
  disabled?:boolean
}

export function FormSelectDanaMasuk({
  control,
  name,
  label,
  supir,
  disabled
}: Props) {
  const { setValue } = useFormContext();
  const {data,isLoading} = useQuery({
    queryKey:['data-handle'],
    queryFn:getHandle
  })
  const [selectedValue, setSelectedValue] = useState<Option | null>(null);
  
  const dataPesanan = data?.map((item)=>({
    value:String(item.id),
    total_harga:item.total_harga,
    label:item.pesanan_id,
    status:item.status,
    supir:item.supir_id
  })) || []
  const dataFilter = dataPesanan.filter((item)=>item.status === "uncompleted"  && item.supir === supir)
  const options: Option[] = dataFilter

  const currentList: Option[] = useWatch({name,control}) || [];

  const handleAdd = () => {
    if (!selectedValue) return;

    const alreadyExists = currentList.some(
      (item) => item.value === selectedValue.value
    );
    if (alreadyExists) return;

    setValue(name, [...currentList, selectedValue]);
    setSelectedValue(null);
  };

  const handleRemove = (value: string) => {
    const updatedList = currentList.filter((item) => item.value !== value);
    setValue(name, updatedList);
  };

  return (
    <FormItem className="grid gap-3 ">
      <div className="grid  gap-2 ">
        <FormLabel>{label}</FormLabel>
        <div className="flex gap-2">
          <FormControl>
            <Select
              value={selectedValue?.value ?? ""}
              onValueChange={(val) => {
                const found = options.find((o) => o.value === val);
                if (found) setSelectedValue(found);
              }}
            >
              <SelectTrigger className="w-full" disabled={disabled}>
                <SelectValue placeholder="Pilih pesanan" />
              </SelectTrigger>
              <SelectContent>
                {options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
          <Button type="button" onClick={handleAdd} className="w-8 h-8 p-0">
            <Plus />
          </Button>
        </div>
        {currentList.length > 0 && (
          <div className="space-y-2 grid grid-cols-3 gap-2 ">
            {currentList.map((item) => {
              const label = options.find((o) => o.value === item.value);
              return (
                <div
                key={item.value}
                className="flex items-center justify-between border rounded px-3 py-2 bg-white shadow-sm"
                >
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {label?.label}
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
