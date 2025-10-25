'use client'

import { Menu, DollarSign, Home, Star, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function SugerenciasPage() {
  const [currentBanco, setCurrentBanco] = useState(0)
  const [currentTarjeta, setCurrentTarjeta] = useState(0)
  const [currentAhorro, setCurrentAhorro] = useState(0)
  const [currentReduccion, setCurrentReduccion] = useState(0)

  const bancos = [
    {
      nombre: "BBVA",
      descripcion: "Cuenta digital sin comisiones con rendimientos del 5% anual",
      imagen: "/bbva-bank.jpg",
    },
    {
      nombre: "Santander",
      descripcion: "Cuenta SuperTasas con hasta 8% de rendimiento anual",
      imagen: "/santander-bank.jpg",
    },
    {
      nombre: "HSBC",
      descripcion: "Cuenta Premier con beneficios exclusivos y sin anualidad",
      imagen: "/hsbc-bank.jpg",
    },
  ]

  const tarjetas = [
    {
      nombre: "Visa Platinum",
      descripcion: "Cashback del 3% en todas tus compras + seguro de viaje",
      imagen: "/visa-platinum.jpg",
    },
    {
      nombre: "Mastercard Gold",
      descripcion: "Meses sin intereses en tiendas participantes + puntos dobles",
      imagen: "/mastercard-gold.jpg",
    },
    {
      nombre: "American Express",
      descripcion: "Acceso a salas VIP y programa de recompensas premium",
      imagen: "/amex-card.jpg",
    },
  ]

  const ahorros = [
    {
      nombre: "CETES",
      descripcion: "Inversión gubernamental segura con rendimientos del 10.5% anual",
      imagen: "/cetes-investment.jpg",
    },
    {
      nombre: "Bolsa de Valores",
      descripcion: "Invierte en acciones mexicanas con potencial de alto rendimiento",
      imagen: "/stock-market.jpg",
    },
    {
      nombre: "Fondos de Inversión",
      descripcion: "Diversifica tu portafolio con fondos administrados profesionalmente",
      imagen: "/investment-funds.jpg",
    },
  ]

  const reducciones = [
    {
      tipo: "Suscripciones",
      titulo: "Combo Streaming",
      descripcion: "Ahorra $200/mes con paquete Netflix + Spotify + Disney+",
      ahorro: "$200",
      imagen: "/streaming-services.jpg",
    },
    {
      tipo: "Supermercado",
      titulo: "Tienda Alternativa",
      descripcion: "Bodega Aurrera tiene precios 15% más bajos que tu supermercado actual",
      ahorro: "$450",
      imagen: "/supermarket-shopping.jpg",
    },
    {
      tipo: "Compras al Mayoreo",
      titulo: "Productos de Limpieza",
      descripcion: "Compra al mayoreo y ahorra 30% en productos que usas frecuentemente",
      ahorro: "$320",
      imagen: "/bulk-shopping.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card px-6 py-4 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-3">
          <Image src="/banorte-logo-red-and-white.jpg" alt="Banorte" width={120} height={40} className="h-10 w-auto" />
        </div>
        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
          <Menu className="w-6 h-6 text-foreground" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 py-8 pb-24 overflow-y-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">Sugerencias</h1>

        {/* Bancos Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Bancos</h2>
            <button className="text-sm text-[#E31E24] font-medium hover:underline">Explorar más</button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              <Image
                src={bancos[currentBanco].imagen || "/placeholder.svg"}
                alt={bancos[currentBanco].nombre}
                width={400}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-foreground mb-2">{bancos[currentBanco].nombre}</h3>
                <p className="text-sm text-muted-foreground">{bancos[currentBanco].descripcion}</p>
              </div>
            </div>

            <button
              onClick={() => setCurrentBanco((prev) => (prev === 0 ? bancos.length - 1 : prev - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => setCurrentBanco((prev) => (prev === bancos.length - 1 ? 0 : prev + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>

            <div className="flex justify-center gap-2 mt-4">
              {bancos.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentBanco ? "w-8 bg-[#E31E24]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tarjetas Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Tarjetas</h2>
            <button className="text-sm text-[#E31E24] font-medium hover:underline">Explorar más</button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              <Image
                src={tarjetas[currentTarjeta].imagen || "/placeholder.svg"}
                alt={tarjetas[currentTarjeta].nombre}
                width={400}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-foreground mb-2">{tarjetas[currentTarjeta].nombre}</h3>
                <p className="text-sm text-muted-foreground">{tarjetas[currentTarjeta].descripcion}</p>
              </div>
            </div>

            <button
              onClick={() => setCurrentTarjeta((prev) => (prev === 0 ? tarjetas.length - 1 : prev - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => setCurrentTarjeta((prev) => (prev === tarjetas.length - 1 ? 0 : prev + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>

            <div className="flex justify-center gap-2 mt-4">
              {tarjetas.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentTarjeta ? "w-8 bg-[#E31E24]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Opciones de ahorro Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Opciones de ahorro</h2>
            <button className="text-sm text-[#E31E24] font-medium hover:underline">Explorar más</button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              <Image
                src={ahorros[currentAhorro].imagen || "/placeholder.svg"}
                alt={ahorros[currentAhorro].nombre}
                width={400}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-foreground mb-2">{ahorros[currentAhorro].nombre}</h3>
                <p className="text-sm text-muted-foreground">{ahorros[currentAhorro].descripcion}</p>
              </div>
            </div>

            <button
              onClick={() => setCurrentAhorro((prev) => (prev === 0 ? ahorros.length - 1 : prev - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => setCurrentAhorro((prev) => (prev === ahorros.length - 1 ? 0 : prev + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>

            <div className="flex justify-center gap-2 mt-4">
              {ahorros.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentAhorro ? "w-8 bg-[#E31E24]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Reducción de gastos Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Reducción de gastos</h2>
            <button className="text-sm text-[#E31E24] font-medium hover:underline">Explorar más</button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              <div className="relative">
                <Image
                  src={reducciones[currentReduccion].imagen || "/placeholder.svg"}
                  alt={reducciones[currentReduccion].titulo}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#E31E24] text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {reducciones[currentReduccion].tipo}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-foreground flex-1">{reducciones[currentReduccion].titulo}</h3>
                  <span className="text-emerald-600 font-bold text-lg ml-2">
                    {reducciones[currentReduccion].ahorro}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{reducciones[currentReduccion].descripcion}</p>
              </div>
            </div>

            <button
              onClick={() => setCurrentReduccion((prev) => (prev === 0 ? reducciones.length - 1 : prev - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => setCurrentReduccion((prev) => (prev === reducciones.length - 1 ? 0 : prev + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>

            <div className="flex justify-center gap-2 mt-4">
              {reducciones.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentReduccion ? "w-8 bg-[#E31E24]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white h-20 flex items-center justify-around border-t-2 border-border shadow-lg">
        <Link
          href="/cashflow"
          className="flex flex-col items-center justify-center gap-1 text-[#E31E24] hover:opacity-80 transition-opacity"
        >
          <DollarSign className="w-8 h-8" strokeWidth={1.5} />
        </Link>

        <div className="h-16 w-px bg-border" />

        <Link
          href="/inicio"
          className="flex flex-col items-center justify-center gap-1 text-[#E31E24] hover:opacity-80 transition-opacity"
        >
          <Home className="w-9 h-9" strokeWidth={1.5} />
        </Link>

        <div className="h-16 w-px bg-border" />

        <Link
          href="/sugerencias"
          className="flex flex-col items-center justify-center gap-1 text-[#E31E24] hover:opacity-80 transition-opacity"
        >
          <Star className="w-8 h-8" strokeWidth={1.5} fill="#E31E24" />
        </Link>
      </nav>
    </div>
  )
}
