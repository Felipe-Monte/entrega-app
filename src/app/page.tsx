'use client';

import { BottomSheet } from '@/components/bottom-sheet';
import { ButtonAdd } from '@/components/buttton-add';
import { CardList } from '@/components/card-list';
import { SplashScreen } from '@/components/splash-screen';
import { useState } from 'react';
import { Header } from '../components/header';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-dvh max-w-4xl mx-auto w-full overflow-hidden">
      <SplashScreen duration={2000} />
      <Header />

      <div className="flex-1 overflow-y-auto scroll-smooth p-3 flex flex-col gap-3">
        <CardList id="1" />
        <CardList id="2" />
        <CardList id="3" />
        <CardList id="4" />
        <CardList id="5" />
        <CardList id="6" />
        <CardList id="7" />
        <CardList id="8" />
        <CardList id="9" />
        <CardList id="10" />
      </div>

      <div className="border-t border-border bg-background p-4">
        <ButtonAdd onClick={() => setIsModalOpen(true)} />
      </div>

      <BottomSheet isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
