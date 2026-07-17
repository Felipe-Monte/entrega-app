interface DetalhesProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetalhesPage({ params }: DetalhesProps) {
  const { id } = await params;

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto w-full">
      <h1>Detalhes</h1>
      <p>{id}</p>
    </div>
  );
}
