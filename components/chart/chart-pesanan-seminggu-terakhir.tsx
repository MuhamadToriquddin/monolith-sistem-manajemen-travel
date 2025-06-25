"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { getPesananMingguan } from "@/action/user/dashboard-page/get-pesanan-mingguan";

export default function ChartPesananSemingguTerakhir() {
    const {data,isLoading} = useQuery({
        queryKey:["data-pesanan-mingguan"],
        queryFn:getPesananMingguan
    })
  return (
    <>
        {isLoading?(
            <div>Loading...</div>
        ):(
        <div className="w-full h-[200px]  pr-10">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                <XAxis dataKey="waktu" fontSize={12} />
                <YAxis allowDecimals={false} fontSize={12} />
                <Tooltip 
                    contentStyle={{ fontSize: 12 }} 
                    itemStyle={{ fontSize: 12 }}    
                    labelStyle={{ fontSize: 12 }} 
                />
                <Line
                    type="monotone"
                    dataKey="pesanan"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Jumlah Pesanan"
                />
                </LineChart>
            </ResponsiveContainer>
            </div>
        )}
    </>
    
    
  );
}
