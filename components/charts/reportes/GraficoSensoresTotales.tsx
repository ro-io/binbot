"use client"

import * as React from "react"
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { database } from "@/lib/firebase"
import { ref, onValue } from "firebase/database"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Lectura {
  ultrasonico_1?: number
  ultrasonico_2?: number
}

interface DatosDia {
  date: string
  ultrasonico_1: number
  ultrasonico_2: number
}

export function GraficoSensoresTotales() {
  const [timeRange, setTimeRange] = React.useState("30d")
  const [datos, setDatos] = React.useState<DatosDia[]>([])

  React.useEffect(() => {
    const lecturasRef = ref(database, "lecturas")

    onValue(lecturasRef, (snapshot) => {
      const data = snapshot.val() || {}
      const entradas: DatosDia[] = Object.entries(data).map(([fecha, horas]) => {
        const horasObj = horas as Record<string, Lectura>
        const lecturas = Object.values(horasObj).filter(
          (l) => (l.ultrasonico_1 ?? -1) >= 0 && (l.ultrasonico_2 ?? -1) >= 0
        )
        const n = lecturas.length

        const suma = lecturas.reduce(
          (acc, val) => {
            acc.u1 += val.ultrasonico_1 ?? 0
            acc.u2 += val.ultrasonico_2 ?? 0
            return acc
          },
          { u1: 0, u2: 0 }
        )

        return {
          date: fecha,
          ultrasonico_1: n > 0 ? +(suma.u1 / n).toFixed(1) : 0,
          ultrasonico_2: n > 0 ? +(suma.u2 / n).toFixed(1) : 0,
        }
      })
      setDatos(entradas)
    })
  }, [])

  const filteredData = datos.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date()
    let daysToSubtract = 30
    if (timeRange === "90d") daysToSubtract = 90
    if (timeRange === "7d") daysToSubtract = 7
    const startDate = new Date(referenceDate)
    startDate.setDate(referenceDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="w-full">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
          <CardTitle>📊 Promedios diarios por sensor</CardTitle>
          <CardDescription>Promedio de distancia en cm (valores válidos únicamente)</CardDescription>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[160px] rounded-lg sm:ml-auto">
            <SelectValue placeholder="Últimos 30 días" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="90d">Últimos 3 meses</SelectItem>
            <SelectItem value="30d">Últimos 30 días</SelectItem>
            <SelectItem value="7d">Últimos 7 días</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        {filteredData.length === 0 ? (
          <div className="flex items-center justify-center h-[250px] text-muted-foreground">
            Sin datos para el rango seleccionado
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={filteredData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString("es-BO", {
                    month: "short",
                    day: "numeric",
                  })
                }
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                unit=" cm"
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `${value} cm`,
                  name === "ultrasonico_1" ? "Sensor 1" : "Sensor 2",
                ]}
                labelFormatter={(label) =>
                  new Date(label).toLocaleDateString("es-BO", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })
                }
              />
              <Legend
                formatter={(value) =>
                  value === "ultrasonico_1" ? "🔊 Sensor Ultrasónico 1" : "🔊 Sensor Ultrasónico 2"
                }
              />
              <Bar dataKey="ultrasonico_1" fill="#5AA792" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ultrasonico_2" fill="#2F7F6D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}