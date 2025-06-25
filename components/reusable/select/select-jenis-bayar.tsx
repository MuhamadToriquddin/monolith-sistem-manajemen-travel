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
  
  export function FormSelectJenisBayar({
    control,
    name,
    label,
  }: Props) {
    const jamArray = [
        "bayar", "tagih"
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
                  <SelectValue placeholder="Pilih jenis bayar" />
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
  