import { PhotoUpload } from '@/components/photo-upload';
import { ArrowLeft, Truck } from 'lucide-react';
import Link from 'next/link';

interface DetalhesProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetalhesPage({ params }: DetalhesProps) {
  const { id } = await params;

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto w-full">
      {/* Header do Detalhes */}
      <header className="sticky top-0 z-50 bg-background flex items-center gap-3 px-4 py-4 border-b border-border">
        <Link
          href="/"
          className="flex items-center justify-center size-9 rounded-lg border border-border bg-background shadow-sm hover:border-secondary transition-all duration-200"
          aria-label="Voltar para a página inicial"
        >
          <ArrowLeft className="size-5 text-secondary" />
        </Link>
        <div className="flex flex-col">
          <h1 className="text-base font-semibold tracking-tight text-primary leading-tight">
            Detalhes da Entrega
          </h1>
          <p className="text-secondary text-xs font-medium">Entrega #{id}</p>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        <div className="bg-background border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center justify-center size-10 rounded-lg bg-neutral-100 text-primary shadow-sm">
              <Truck className="size-5" />
            </div>
            <h2 className="text-sm font-semibold text-primary">
              Saída do depósito
            </h2>
          </div>
          <PhotoUpload placeholder="Tirar foto de saída" />
        </div>
      </main>
    </div>
  );
}
