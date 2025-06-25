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
  import { getSupir } from "@/action/get-action/get-supir";
  import { useQuery } from "@tanstack/react-query";

  interface Props {
    control: Control<any>; 
    name: string; 
    label: string;
    disabled?:boolean
  }
  
  export function FormSelectSupir({
    control,
    name,
    label,
    disabled
  }: Props) {
    const {data,isLoading} = useQuery({
      queryKey:["data-supir"],
      queryFn:getSupir
    })
    if(!data || isLoading) return

    const options = data.map((item)=>({
      value:String(item.id),
      label:item.nama_supir
    }))
    // const options = dataSupir?.map((item)=>({
    //     value:String(item.id),
    //     label:item.nama_supir
    // }))??[]


      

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
                disabled={disabled}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih supir" />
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
  