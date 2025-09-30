import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center flex-col mt-9 gap-3">
      <h1 className="text-6xl font-bold text-red-500">Página não encontrada</h1>
      <p>A página que você está procurando não existe.</p>
      <Link href="/">Voltar para a página inicial</Link>
    </div>
  );
}