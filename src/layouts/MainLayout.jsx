import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function MainLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-[#071428]">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="flex-1 ml-[260px] pt-16">
        <Header toggleMobileSidebar={() => setIsOpen((v) => !v)} />
        <main className="p-6 pt-6">{children}</main>
      </div>
    </div>
  );
}
