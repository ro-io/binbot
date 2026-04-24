"use client"

import * as React from "react"
import '@/lib/firebase.ts'
import { TrendingUp } from "lucide-react"
import { getDatabase, ref, onValue } from "firebase/database"
import {
  Card, CardContent, CardDescription,
  CardFooter, CardHeader, CardTitle,
} from "@/components/ui/card"

const MAX_DISTANCIA = 400

function getColor(value: number) {
  if (value < 50)  return "#E05C5C"
  if (value < 150) return "#E0A85C"
  return "#6DBB74"
}

export function UltrasonicoChart({ sensorId, titulo }: {
  sensorId: "ultrasonico_1" | "ultrasonico_2"
  titulo: string
}) {
  const [distancia, setDistancia] = React.useState(0)

  React.useEffect(() => {
    const db = getDatabase()
    const sensorRef = ref(db, `lecturas_actuales/${sensorId}`)
    const unsubscribe = onValue(sensorRef, (snapshot) => {
      const val = snapshot.val()
      if (typeof val === "number" && val >= 0) {
        setDistancia(val)
      }
    })
    return () => unsubscribe()
  }, [sensorId])

  const color = getColor(distancia)
  const porcentaje = Math.min((distancia / MAX_DISTANCIA) * 100, 100)

  return (
    <Card className="bg-card text-card-foreground border border-border shadow-sm">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-lg font-semibold">📡 {titulo}</CardTitle>
        <CardDescription className="text-muted-foreground">
          Actualizado en tiempo real
        </CardDescription>
      </CardHeader>

      <CardContent className="flex items-center justify-center py-8">
        <div className="relative flex items-center justify-center w-48 h-48 rounded-full border-8"
          style={{ borderColor: color }}>
          <div className="text-center">
            <p className="text-4xl font-bold" style={{ color }}>
              {distancia}
            </p>
            <p className="text-sm text-muted-foreground">cm</p>
            <p className="text-xs text-muted-foreground mt-1">
              {porcentaje.toFixed(0)}% del rango
            </p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          Último valor registrado <TrendingUp className="h-4 w-4 text-[#5AA792]" />
        </div>
        <div className="text-muted-foreground">
          Distancia en centímetros (máx {MAX_DISTANCIA} cm)
        </div>
      </CardFooter>
    </Card>
  )
}
