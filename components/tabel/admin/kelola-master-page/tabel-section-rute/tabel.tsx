"use client"
import TableTemplate from "@/components/reusable/tabel-template/tabel-template";
import { useQuery } from "@tanstack/react-query";
import { getRute } from "@/action/get-action/get-rute";
import { columns } from "./column";

export const TabelSectionRute = ()=>{
    const {data,isLoading} = useQuery({
            queryKey:['data-rute'],
            queryFn: getRute
        })
    return(
        <>
            {isLoading?(
                    <div>Loading</div>
            ):(
            <TableTemplate 
            data={data ?? []} 
            columns={columns} 
            filterableColumns={["nama_rute"]} 
            defaultSorting={{id:"nama_rute",desc:false}}
            />
            )}
        </>
        
    )
}