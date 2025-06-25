"use client"
import TableTemplate from "@/components/reusable/tabel-template/tabel-template";
import { useQuery } from "@tanstack/react-query";
import { getSupir } from "@/action/get-action/get-supir";
import { columns } from "./column";
import { getUser } from "@/action/get-action/get-user";


export const TabelSectionUser = ()=>{
    const {data,isLoading} = useQuery({
            queryKey:['data-user'],
            queryFn: getUser
        })
    return(
        <>
            {isLoading?(
                    <div>Loading</div>
            ):(
            <TableTemplate 
            data={data ?? []} 
            columns={columns} 
            filterableColumns={["username"]} 
            defaultSorting={{id:"username",desc:false}}
            />
            )}

            
        </>
        
    )
}