"use client"
import TableTemplate from "@/components/reusable/tabel-template/tabel-template";
import { useQuery } from "@tanstack/react-query";
import { getSupir } from "@/action/get-action/get-supir";
import { columns } from "./column";


export const TabelSectionSupir = ()=>{
    const {data,isLoading} = useQuery({
            queryKey:['data-supir'],
            queryFn: getSupir
        })
    return(
        <>
            {isLoading?(
                    <div>Loading</div>
            ):(
            <TableTemplate 
            data={data ?? []} 
            columns={columns} 
            filterableColumns={["nama_supir"]} 
            defaultSorting={{id:"nama_supir",desc:false}}
            />
            )}

            
        </>
        
    )
}