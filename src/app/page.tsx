import { ButtonAdd } from '@/components/buttton-add';
import { CardList } from '@/components/card-list';
import { Header } from '../components/header';

export default function Home() {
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
        <ButtonAdd />
      </div>
    </div>
  );
}
