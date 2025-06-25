import { useEffect, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable,
  getPaginationRowModel,
} from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { PaginationControls } from "./paginationcontrol";

type SortingState = { id: string; desc: boolean }[];

type TableComponentProps<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  filterableColumns?: string[];
  defaultSorting?: { id: string; desc: boolean };
  customGlobalFilterFn?: (row: any, columnId: string, value: string) => boolean;
};

export default function TableTemplate<T>({
  data,
  columns,
  filterableColumns = [],
  defaultSorting = { id: "id", desc: false },
  customGlobalFilterFn
}: TableComponentProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([defaultSorting]);
  const [filter, setFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onGlobalFilterChange: setFilter,
    state: { sorting, globalFilter: filter },
    globalFilterFn: (row, columnId, value) => {
        if (customGlobalFilterFn) {
            return customGlobalFilterFn(row, columnId, value);
            }
      return filterableColumns.some((col) =>
        String(row.getValue(col)).toLowerCase().includes(value.toLowerCase())
      );
    },
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: false,
  });

  // Update pageSize dalam table setiap kali berubah
  useEffect(() => {
    table.setPageSize(5);
  }, [table]);

  return (
    <div className="text-xs">
      {/* Search Input */}
      <div className="flex gap-3 justify-between items-center">
        <Input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Cari data..."
          className="w-[300px] p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-xs h-auto"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto  mt-4  w-full  shadow-sm p-2 rounded-lg ">
        <table className="w-full border-collapse text-xs text-gray-600 ">
          {/* Table Header */}
          <thead className="border-b-2 border-gray-300 text-left">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="p-2 font-medium text-gray-600 cursor-pointer hover:bg-gray-200 text-xs"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getIsSorted() === "asc" ? " ↑" : header.column.getIsSorted() === "desc" ? " ↓" : ""}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          {/* Table Body */}
          <tbody >
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="p-2  text-xs">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PaginationControls table={table}/>
    </div>
  );
}
