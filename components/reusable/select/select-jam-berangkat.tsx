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
  
  interface Props {
    control: Control<any>; 
    name: string; 
    label: string;
  }
  
  export function FormSelectJamBerangkat({
    control,
    name,
    label,
  }: Props) {
    const jamArray = [
        "00.00", "01.00", "02.00", "03.00", "04.00", "05.00", "06.00", "07.00",
        "08.00", "09.00", "10.00", "11.00", "12.00", "13.00", "14.00", "15.00",
        "16.00", "17.00", "18.00", "19.00", "20.00", "21.00", "22.00", "23.00"
      ];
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
                  field.onChange(val)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih jam berangkat" />
                </SelectTrigger>
                <SelectContent>
                    {jamArray.map((item)=>(
                        <SelectItem key={item} value={item}>{item}</SelectItem>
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
  