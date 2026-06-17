import { CardList } from '@/components/card-list';
import { Header } from '../components/header';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto w-full">
      <Header />

      <div className="p-3">
        <CardList />
      </div>
    </div>
  );
}
