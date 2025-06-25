import { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { MdNavigateNext,MdNavigateBefore } from "react-icons/md";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


interface PaginationControlsProps<TData> {
  table: Table<TData>;
}

export const PaginationControls = <TData,>({ table }: PaginationControlsProps<TData>) => {
  return (
    <div className="flex justify-between items-center mt-3">
      <div className="flex gap-2 items-center">
      <span className="text-xs text-gray-700 font-normal">Rows per page</span>
      <Select
        value={String(table.getState().pagination.pageSize)}
        onValueChange={(value) => table.setPageSize(Number(value))}
      >
        <SelectTrigger className="w-[100px] h-auto">
          <SelectValue placeholder="Page size" />
        </SelectTrigger>
        <SelectContent>
          {[5, 10, 20, 50].map((size) => (
            <SelectItem key={size} value={String(size)}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      </div>
      <div className="flex justify-between items-center gap-2 pt-4">
        <Button variant={"outline"} className="h-auto w-auto" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          <MdNavigateBefore size={5}/>
        </Button>
        <span>
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </span>
        <Button variant={"outline"} className="h-auto w-auto" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          <MdNavigateNext size={5}/>
        </Button>
      </div>

    </div>
  );
}
