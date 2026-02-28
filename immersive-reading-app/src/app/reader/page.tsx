import Link from "next/link";

export default function ReaderDashboard() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Estante de Livros</h1>
            <p className="text-neutral-500 mt-2">Escolha sua próxima jornada imersiva.</p>
          </div>
          <div className="flex gap-4 items-center">
            <span className="text-sm font-medium bg-neutral-200 px-3 py-1 rounded-full text-neutral-700">Plano Ouro</span>
            <Link href="/" className="text-sm font-medium text-neutral-500 hover:text-neutral-900 underline underline-offset-4">
              Sair
            </Link>
          </div>
        </header>

        {/* Categories / Filters */}
        <nav className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {['Para Você', 'Mais Lidos', 'Romance', 'Ficção', 'Terror', 'Suspense', 'Fantasia'].map((cat, i) => (
            <button key={i} className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${i === 0 ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'}`}>
              {cat}
            </button>
          ))}
        </nav>

        {/* Book Grid */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">Lendo no momento</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Book Card */}
            <Link href="/read" className="group flex flex-col gap-3">
              <div className="aspect-[2/3] w-full bg-neutral-200 rounded-xl overflow-hidden relative shadow-sm transition group-hover:shadow-md">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-2/3"></div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg leading-tight group-hover:text-indigo-600 transition-colors">A Caverna dos Ecos</h3>
                <p className="text-sm text-neutral-500">por M. S. Silva</p>
              </div>
            </Link>

          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Descobertas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Book Card */}
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group flex flex-col gap-3 cursor-pointer">
                <div className="aspect-[2/3] w-full bg-neutral-200 rounded-xl overflow-hidden relative shadow-sm transition group-hover:shadow-md border border-neutral-200 flex items-center justify-center">
                  <span className="text-neutral-400 font-serif">Capa {i}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg leading-tight group-hover:text-indigo-600 transition-colors">Título do Livro {i}</h3>
                  <p className="text-sm text-neutral-500">Autor Desconhecido</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-amber-500 text-sm">★</span>
                    <span className="text-sm text-neutral-600 font-medium">4.{8 - i}</span>
                    <span className="text-xs text-neutral-400">({120 * i} avaliações)</span>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </section>

      </div>
    </div>
  );
}
