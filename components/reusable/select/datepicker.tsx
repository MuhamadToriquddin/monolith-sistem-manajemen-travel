import {
    FormControl,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form";
import { CalendarIcon } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { Controller, Control } from "react-hook-form";
import { format } from "date-fns";
  
  interface Props {
    control: Control<any>; 
    name: string; 
    label: string;
  }
  
  export function DatePicker({
    control,
    name,
    label,
  }: Props) {

    

    return (
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem className="grid gap-2">
            <FormLabel>{label}</FormLabel>
            <Popover>
                <PopoverTrigger asChild className="h-8">
                <FormControl>
                    <button
                    type="button"
                    className={cn(
                        "flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm",
                        !field.value && "text-muted-foreground"
                    )}
                    >
                    {field.value
                        ? format(new Date(field.value), "PPP")
                        : "Pilih tanggal"}
                    <CalendarIcon className="ml-2 h-4 w-4 opacity-50" />
                    </button>
                </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={field.value ? new Date(field.value) : undefined}
                    onSelect={(date) => {
                    if (date) {
                        field.onChange(format(date, "yyyy-MM-dd"))
                    }
                    }}
                    fromDate={new Date(new Date().setFullYear(new Date().getFullYear() - 1))}
                    toDate={new Date(new Date().setFullYear(new Date().getFullYear() + 1))}
                    initialFocus
                />
                </PopoverContent>
            </Popover>
            <FormMessage />
        </FormItem>
        )}
      />
    );
  }
  