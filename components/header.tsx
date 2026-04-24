"use client"

import React from "react"
import Image from "next/image"
import { BotonNotificaciones } from "@/components/BotonNotificaciones"
import { AlertPanelFijo } from "@/components/alertSection"

function Header() {
  return (
    <>
      <div className="fixed z-50 w-full h-16 border-b border-gray-300 dark:border-gray-700 shadow-sm bg-white dark:bg-[#121212] overflow-hidden">

        {/* Fondo de imagen con opacidad */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: `url('/image/fondo-header.png')` }}
        />

        {/* Contenido del header */}
        <div className="relative w-full h-16 flex justify-between items-center px-4 z-10">
          <header className="flex items-center space-x-4">
            <Image
              src="/image/agricultura.png"
              alt="logo"
              width={80}
              height={50}
            />
            <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 tracking-wide">
              BINBOT
            </h1>
          </header>

          <div className="flex items-center gap-3">
            <BotonNotificaciones />
          </div>
        </div>
      </div>

      <AlertPanelFijo />
    </>
  )
}

export default Header