"use client";

import { useState } from 'react';
import { ButtonAdd } from '@/components/buttton-add';
import { CardList } from '@/components/card-list';
import { Header } from '../components/header';
import { BottomSheet } from '@/components/bottom-sheet';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto w-full">
      <Header />

      <div className="flex-1 overflow-y-auto scroll-smooth p-3 flex flex-col gap-3">
        <CardList />
        <CardList />
        <CardList />
        <CardList />
        <CardList />
        <CardList />
        <CardList />
        <CardList />
        <CardList />
        <CardList />
      </div>

      <div className="border-t border-border bg-background p-4">
        <ButtonAdd onClick={() => setIsModalOpen(true)} />
      </div>

      <BottomSheet isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

