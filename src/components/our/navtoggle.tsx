'use client'

import Link from "next/link"
import { Toggle } from "../ui/toggle"
import { usePathname } from "next/navigation"


interface navToggleProps {
    path: string,
    children?: React.ReactNode
}

/// A Simple wrapper for a toggle that serves as a nav button and fills automatically
export default function NavToggle({
    path, 
    children
}: navToggleProps) {
    // Get the current path so we can fill in
    const current_pathname = usePathname();

    const is_filled = current_pathname == path;
    
    return <div className="size-full flex-1 flex items-center justify-center h-full w-full hover:bg-gray-50 transition-colors border-r border-gray-200">
        
        <Link href={path} className="w-full">
                <Toggle defaultPressed={is_filled} className="size-full w-full h-full data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-rose-600 data-[state=on]:*:[svg]:stroke-rose-600">
                    {children}
                </Toggle>
            </Link>
        
    </div>
    
    
}