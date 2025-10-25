'use client'

import { DollarSign, Home, PlusIcon, Star } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { Toggle } from "./ui/toggle";
import NavToggle from "./our/navtoggle";

export default function Navbar() {

    // TODO If we are at home, transform home button to add spending

    return <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around">
 
          
          <NavToggle path="/cashflow">
                <DollarSign className="w-9 h-9 stroke-[1.5] stroke-rose-600" />
          </NavToggle>

          <NavToggle path="/" >
                <Home className="w-9 h-9 stroke-[1.5] stroke-rose-600" />
          </NavToggle>

          <NavToggle path="/sugerencias" >
                <Star className="w-9 h-9 stroke-[1.5] stroke-rose-600" />
          </NavToggle>
        </div>
      </div>
}