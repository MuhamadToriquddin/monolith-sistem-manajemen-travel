"use client"

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ReactNode } from "react"

interface SectionCardProps{
    description:string,
    content:string,
    footer:string,
    icon:ReactNode
}

export function SectionCard({description,content,footer,icon}:SectionCardProps) {
  return (
      <Card className="@container/card h-[150px]">
        <CardHeader className="relative">
          <CardDescription>{description}</CardDescription>
          <CardTitle className="@[250px]/card:text-3xl text-2xl font-semibold tabular-nums">
            {content}
          </CardTitle>
          <div className="absolute right-6 top-6 ">
            {icon}
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start text-sm">
          <div className="text-muted-foreground text-xs">
            {footer}
          </div>
        </CardFooter>
      </Card>
    
  )
}
