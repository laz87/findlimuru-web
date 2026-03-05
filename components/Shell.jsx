// components/Shell.jsx
// This wraps every page with the Header, SideMenu, TabBar and WhatsApp button
'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import SideMenu from '@/components/SideMenu';
import TabBar from '@/components/TabBar';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function Shell({ children, showSearch = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <Header onMenu={() => setMenuOpen(o => !o)} />
      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <TabBar />
      <WhatsAppFloat />
    </>
  );
}
