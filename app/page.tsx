"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, Search, ChevronRight, ChevronLeft, DollarSign, Home, Star, Plus } from "lucide-react"

export default function InicioDashboard() {
  const [currentRecommendation, setCurrentRecommendation] = useState(0)

  const transactions = [
    { id: 1, description: "Supermercado Soriana", amount: -850.0, date: "2024-01-15", method: "Tarjeta débito" },
    { id: 2, description: "Depósito nómina", amount: 15000.0, date: "2024-01-15", method: "Transferencia" },
    { id: 3, description: "Netflix", amount: -299.0, date: "2024-01-14", method: "Tarjeta crédito" },
    { id: 4, description: "Gasolina Pemex", amount: -600.0, date: "2024-01-14", method: "Tarjeta débito" },
    { id: 5, description: "Transferencia recibida", amount: 2000.0, date: "2024-01-13", method: "Transferencia" },
  ]

  const recommendations = [
    {
      title: "Combo de Suscripciones",
      description: "Ahorra $200/mes combinando Netflix, Spotify y Disney+ en un paquete familiar",
      savings: "$200",
      type: "Suscripciones",
      image: "/streaming-services.jpg",
    },
    {
      title: "Supermercado Alternativo",
      description: "Bodega Aurrera tiene precios 15% más bajos en productos que compras frecuentemente",
      savings: "$450",
      type: "Compras",
      image: "/supermarket-shopping.jpg",
    },
    {
      title: "Compra al Mayoreo",
      description: "Compra papel higiénico y productos de limpieza al mayoreo y ahorra 30%",
      savings: "$300",
      type: "Hogar",
      image: "/bulk-shopping.jpg",
    },
    {
      title: "Gasolinera Más Económica",
      description: "La gasolinera a 2km de tu ruta tiene precios $2/litro más bajos",
      savings: "$160",
      type: "Transporte",
      image: "/gas-station.jpg",
    },
  ]

  const totalIngresos = transactions.filter((t) => t.amount > 0).reduce((sum, t) => sum + t.amount, 0)

  const totalEgresos = Math.abs(transactions.filter((t) => t.amount < 0).reduce((sum, t) => sum + t.amount, 0))

  const nextRecommendation = () => {
    setCurrentRecommendation((prev) => (prev + 1) % recommendations.length)
  }

  const prevRecommendation = () => {
    setCurrentRecommendation((prev) => (prev - 1 + recommendations.length) % recommendations.length)
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white p-4 flex items-center justify-between shadow-sm">
        <Image
          src="/banorte-logo-red-and-white.jpg"
          alt="Banorte Logo"
          width={120}
          height={40}
          className="object-contain"
        />
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Menu className="w-6 h-6 text-[#E31E24]" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar transacciones..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E31E24] focus:border-transparent"
          />
        </div>
      </div>

      {/* Ingresos y Egresos Cards */}
      <div className="px-4 pb-4 grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative">
          <p className="text-sm text-gray-600 mb-1">Ingresos</p>
          <p className="text-2xl font-bold text-green-600">
            ${totalIngresos.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
          </p>
          <button className="absolute top-4 right-4 w-8 h-8 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors shadow-md">
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative">
          <p className="text-sm text-gray-600 mb-1">Egresos</p>
          <p className="text-2xl font-bold text-red-600">
            ${totalEgresos.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
          </p>
          <button className="absolute top-4 right-4 w-8 h-8 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors shadow-md">
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Transacciones */}
      <div className="px-4 pb-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Transacciones</h2>
            <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{transaction.description}</p>
                  <p className="text-sm text-gray-500">
                    {transaction.date} • {transaction.method}
                  </p>
                </div>
                <p className={`font-semibold ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                  {transaction.amount > 0 ? "+" : ""}$
                  {Math.abs(transaction.amount).toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reducción de Gastos */}
      <div className="px-4 pb-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Reducción de gastos</h2>
            <button className="text-sm text-[#E31E24] font-medium hover:underline">Ver más</button>
          </div>

          {/* Carousel */}
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentRecommendation * 100}%)` }}
              >
                {recommendations.map((rec, index) => (
                  <div key={index} className="w-full flex-shrink-0 p-4">
                    <div className="relative rounded-xl overflow-hidden mb-3">
                      <Image
                        src={rec.image || "/placeholder.svg"}
                        alt={rec.title}
                        width={400}
                        height={200}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {rec.type}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-2">{rec.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-green-600 font-bold text-lg">Ahorra {rec.savings}</span>
                      <button className="text-sm text-[#E31E24] font-medium hover:underline">Más info</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevRecommendation}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-800" />
            </button>
            <button
              onClick={nextRecommendation}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-800" />
            </button>

            {/* Indicators */}
            <div className="flex justify-center gap-2 pb-4">
              {recommendations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentRecommendation(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentRecommendation ? "bg-[#E31E24] w-6" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around h-16">
          <Link
            href="/cashflow"
            className="flex-1 flex items-center justify-center h-full hover:bg-gray-50 transition-colors border-r border-gray-200"
          >
            <DollarSign className="w-7 h-7 text-[#E31E24] stroke-[1.5]" />
          </Link>
          <Link
            href="/inicio"
            className="flex-1 flex items-center justify-center h-full hover:bg-gray-50 transition-colors border-r border-gray-200"
          >
            <Home className="w-8 h-8 text-[#E31E24] stroke-[1.5]" />
          </Link>
          <Link
            href="/sugerencias"
            className="flex-1 flex items-center justify-center h-full hover:bg-gray-50 transition-colors"
          >
            <Star className="w-7 h-7 text-[#E31E24] stroke-[1.5]" />
          </Link>
        </div>
      </div>
    </div>
  )
}
