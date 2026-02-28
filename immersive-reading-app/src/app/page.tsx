import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center space-y-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
          Leitura Imersiva
        </h1>
        <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-2xl mx-auto">
          Uma plataforma que transforma a leitura em uma experiência sensorial imersiva com cenografia dinâmica e trilha sonora adaptativa.
        </p>

        <div className="grid md:grid-cols-2 gap-8 pt-12">
          {/* Reader Area */}
          <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 space-y-6 flex flex-col items-center justify-between">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold">Para Leitores</h2>
              <p className="text-neutral-400">
                Mergulhe em histórias com foco profundo e ambiente adaptativo.
              </p>
              <ul className="text-sm text-left text-neutral-500 space-y-2 max-w-xs mx-auto">
                <li>• Plano Uno (1 livro/mês): R$ 19,90</li>
                <li>• Plano Ouro (3 livros/mês): R$ 49,90</li>
                <li>• Plano Diamante (6 livros/mês): R$ 99,90</li>
              </ul>
            </div>
            <div className="space-x-4 w-full flex justify-center pt-4">
              <Link
                href="/reader"
                className="bg-neutral-100 text-neutral-950 px-6 py-3 rounded-full font-medium hover:bg-neutral-200 transition-colors"
              >
                Acessar Plataforma
              </Link>
            </div>
          </div>

          {/* Writer Area */}
          <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 space-y-6 flex flex-col items-center justify-between">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold">Para Escritores</h2>
              <p className="text-neutral-400">
                Crie experiências sensoriais únicas, gerencie seus livros e seja remunerado por leitura.
              </p>
            </div>
            <div className="space-x-4 w-full flex justify-center pt-4">
              <Link
                href="/writer"
                className="bg-neutral-800 text-neutral-100 border border-neutral-700 px-6 py-3 rounded-full font-medium hover:bg-neutral-700 transition-colors"
              >
                Portal do Escritor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
