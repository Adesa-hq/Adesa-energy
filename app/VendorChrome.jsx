'use client';
import {usePathname} from 'next/navigation';
export default function VendorChrome({vendorContent,children}){const path=usePathname();return path.startsWith('/vendors/')?<div id="main-content">{vendorContent}</div>:children;}
export function NormalPagesOnly({children}){const path=usePathname();return path.startsWith('/vendors/')?null:children;}
