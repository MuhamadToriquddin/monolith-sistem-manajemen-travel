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
  
  export function FormSelectTipePerjalanan({
    control,
    name,
    label,
  }: Props) {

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
                <SelectTrigger className="w-full mb-3">
                  <SelectValue placeholder="Pilih tipe perjalanan" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem key="reguler" value="reguler">Reguler</SelectItem>
                    <SelectItem key="drop" value="drop">Drop</SelectItem>  
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }
  