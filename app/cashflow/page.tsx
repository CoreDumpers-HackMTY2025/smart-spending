'use client'

import { Menu, DollarSign, Home, Star, Plus, ChevronDown, TrendingUp, TrendingDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function CashFlowMenu() {
  const [expandedSection, setExpandedSection] = useState<number | null>(null)

  const savingsData = [
    { month: "Ene", amount: 5000 },
    { month: "Feb", amount: 7500 },
    { month: "Mar", amount: 6200 },
    { month: "Abr", amount: 8900 },
    { month: "May", amount: 10500 },
    { month: "Jun", amount: 9800 },
    { month: "Jul", amount: 11200 },
    { month: "Ago", amount: 12800 },
    { month: "Sep", amount: 11500 },
    { month: "Oct", amount: 13200 },
    { month: "Nov", amount: 14500 },
    { month: "Dic", amount: 16000 },
  ]

  const totalSavings = savingsData.reduce((sum, item) => sum + item.amount, 0)

  const menuOptions = [
    {
      id: 1,
      title: "Ingresos",
      icon: "💰",
      color: "border-green-500",
      showPlus: true,
      plusColor: "text-green-600 bg-green-50",
      content: (
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Salario Mensual</p>
              <p className="text-sm text-muted-foreground">15 Nov 2024</p>
            </div>
            <p className="text-lg font-bold text-green-600">+$25,000</p>
          </div>
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Freelance Proyecto</p>
              <p className="text-sm text-muted-foreground">10 Nov 2024</p>
            </div>
            <p className="text-lg font-bold text-green-600">+$8,500</p>
          </div>
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Venta en línea</p>
              <p className="text-sm text-muted-foreground">5 Nov 2024</p>
            </div>
            <p className="text-lg font-bold text-green-600">+$3,200</p>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Egresos",
      icon: "💸",
      color: "border-red-500",
      showPlus: true,
      plusColor: "text-red-600 bg-red-50",
      content: (
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Renta</p>
              <p className="text-sm text-muted-foreground">1 Nov 2024</p>
            </div>
            <p className="text-lg font-bold text-red-600">-$8,000</p>
          </div>
          <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Supermercado</p>
              <p className="text-sm text-muted-foreground">12 Nov 2024</p>
            </div>
            <p className="text-lg font-bold text-red-600">-$2,500</p>
          </div>
          <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Gasolina</p>
              <p className="text-sm text-muted-foreground">18 Nov 2024</p>
            </div>
            <p className="text-lg font-bold text-red-600">-$1,200</p>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Bancos/Tarjetas",
      icon: "🏦",
      color: "border-blue-500",
      showPlus: true,
      plusColor: "text-blue-600 bg-blue-50",
      content: (
        <div className="space-y-3">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-semibold text-foreground">Banorte</p>
              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">Cuenta</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">$45,230.50</p>
            <p className="text-sm text-muted-foreground mt-1">**** 4521</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-semibold text-foreground">BBVA</p>
              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">Cuenta</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">$12,890.00</p>
            <p className="text-sm text-muted-foreground mt-1">**** 7832</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-semibold text-foreground">Visa Platinum</p>
              <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded">Crédito</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">$8,450.00</p>
            <p className="text-sm text-muted-foreground mt-1">**** 3421 • Límite: $50,000</p>
          </div>
        </div>
      ),
    },
    {
      id: 5,
      title: "Metas de ahorro",
      icon: "🎯",
      color: "border-purple-500",
      showPlus: false,
      content: (
        <div className="space-y-4">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#a855f7" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Total Ahorrado en 2024</p>
            <p className="text-3xl font-bold text-purple-600">${totalSavings.toLocaleString()}</p>
          </div>
        </div>
      ),
    },
    {
      id: 6,
      title: "Desarrollo",
      icon: "📈",
      color: "border-orange-500",
      showPlus: true,
      plusColor: "text-orange-600 bg-orange-50",
      content: (
        <div className="space-y-3">
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-semibold text-foreground">Bolsa de Valores</p>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-orange-600">$125,450.00</p>
            <p className="text-sm text-green-600 mt-1">+12.5% este mes</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-semibold text-foreground">Bitcoin</p>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-orange-600">$45,230.00</p>
            <p className="text-sm text-green-600 mt-1">+8.3% este mes</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="font-semibold text-foreground">CETES</p>
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-orange-600">$80,000.00</p>
            <p className="text-sm text-red-600 mt-1">-2.1% este mes</p>
          </div>
        </div>
      ),
    },
    {
      id: 7,
      title: "Subscripciones",
      icon: "📱",
      color: "border-purple-500",
      showPlus: true,
      plusColor: "text-purple-600 bg-purple-50",
      content: (
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Netflix Premium</p>
              <p className="text-sm text-muted-foreground">Mensual</p>
            </div>
            <p className="text-lg font-bold text-purple-600">$299/mes</p>
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Spotify Family</p>
              <p className="text-sm text-muted-foreground">Mensual</p>
            </div>
            <p className="text-lg font-bold text-purple-600">$199/mes</p>
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <div>
              <p className="font-semibold text-foreground">Amazon Prime</p>
              <p className="text-sm text-muted-foreground">Anual</p>
            </div>
            <p className="text-lg font-bold text-purple-600">$899/año</p>
          </div>
        </div>
      ),
    },
  ]

  const toggleSection = (id: number) => {
    setExpandedSection(expandedSection === id ? null : id)
  }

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
        {/* Title */}
        <h1 className="text-4xl font-bold text-foreground mb-8 text-center">Cashflow</h1>

        {/* Menu Grid */}
        <div className="space-y-4">
          {menuOptions.map((option) => (
            <div key={option.id} className={`border-2 ${option.color} rounded-2xl bg-card overflow-hidden`}>
              <div className="p-6 relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{option.icon}</span>
                    <button className="text-xl font-semibold text-foreground hover:opacity-80 transition-opacity text-left">
                      {option.title}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    {option.showPlus && (
                      <button
                        className={`w-10 h-10 rounded-full ${option.plusColor} flex items-center justify-center shadow-md hover:shadow-lg transition-shadow`}
                      >
                        <Plus className="w-6 h-6" strokeWidth={2.5} />
                      </button>
                    )}
                    <button
                      onClick={() => toggleSection(option.id)}
                      className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
                    >
                      <ChevronDown
                        className={`w-6 h-6 text-foreground transition-transform ${
                          expandedSection === option.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
              {expandedSection === option.id && (
                <div className="px-6 pb-6 pt-2 border-t border-border">{option.content}</div>
              )}
            </div>
          ))}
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
