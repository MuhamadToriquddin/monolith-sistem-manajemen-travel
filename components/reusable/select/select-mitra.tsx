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
  import { Controller, Control } from "react-hook-form";
  import { useQuery } from "@tanstack/react-query";
  import { getMitra } from "@/action/get-action/get-mitra";

  interface Props {
    control: Control<any>; 
    name: string; 
    label: string;
  }
  
  export function FormSelectMitra({
    control,
    name,
    label,
  }: Props) {
    const {data,isLoading} = useQuery({
      queryKey:['data-mitra'],
      queryFn:getMitra
    })

    if(!data || isLoading) return []
    const options = data?.map((item)=>({
      value:String(item.id),
      label:item.nama_mitra
    })) ?? []

    return (
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem className="grid gap-2 group">
            <FormLabel className="group-focus-within:text-primary">
              {label}
            </FormLabel>
            <FormControl>
              <Select
                value={field.value?.toString() ?? undefined}
                onValueChange={(val) =>
                  field.onChange( Number(val))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih mitra" />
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
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }
  