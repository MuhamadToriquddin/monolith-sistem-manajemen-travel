"use client"
import TableTemplate from "@/components/reusable/tabel-template/tabel-template";
import { useQuery } from "@tanstack/react-query";
import { getMitra } from "@/action/get-action/get-mitra";
import { columns } from "./column";

export const TabelSectionMitra = ()=>{
    const {data,isLoading} = useQuery({
            queryKey:['data-mitra'],
            queryFn: getMitra
        })
    return(
        <>
            {isLoading?(
                    <div>Loading</div>
            ):(
            <TableTemplate 
            data={data ?? []} 
            columns={columns} 
            filterableColumns={["nama_mitra"]} 
            defaultSorting={{id:"nama_mitra",desc:false}}
            />
            )}

        </>
        
    )
}