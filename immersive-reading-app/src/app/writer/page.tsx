import Link from "next/link";

export default function WriterDashboard() {
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Portal do Escritor</h1>
            <p className="text-neutral-500 mt-2">Gerencie suas obras e crie experiências sensoriais.</p>
          </div>
          <Link href="/" className="text-sm font-medium text-neutral-500 hover:text-neutral-900 underline underline-offset-4">
            Voltar ao Início
          </Link>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Books Management */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">Meus Livros</h2>
                <button className="bg-neutral-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-neutral-800 transition">
                  + Novo Livro
                </button>
              </div>

              <div className="space-y-4">
                {/* Book Item */}
                <div className="border border-neutral-100 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-neutral-300 transition-colors">
                  <div>
                    <h3 className="font-semibold text-lg">O Eco do Abismo</h3>
                    <p className="text-sm text-neutral-500">Suspense • 1.204 leituras</p>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-4 py-2 bg-neutral-100 text-neutral-700 rounded-lg text-sm font-medium hover:bg-neutral-200 transition">
                      Editar Texto
                    </button>
                    <button className="flex-1 md:flex-none px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition border border-indigo-100">
                      Ambientação IA
                    </button>
                  </div>
                </div>

                <div className="border border-neutral-100 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-neutral-300 transition-colors">
                  <div>
                    <h3 className="font-semibold text-lg">Sombras de Ontem</h3>
                    <p className="text-sm text-neutral-500">Mistério • 840 leituras</p>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-4 py-2 bg-neutral-100 text-neutral-700 rounded-lg text-sm font-medium hover:bg-neutral-200 transition">
                      Editar Texto
                    </button>
                    <button className="flex-1 md:flex-none px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition border border-indigo-100">
                      Ambientação IA
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">

            {/* Financial Overview */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h2 className="text-xl font-semibold mb-6">Resumo Financeiro</h2>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-neutral-500 font-medium">Ganho no Mês (R$ 5/leitura)</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">R$ 1.250,00</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
                  <div>
                    <p className="text-xs text-neutral-500">Ano atual</p>
                    <p className="font-semibold mt-1">R$ 4.500,00</p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500">Total Histórico</p>
                    <p className="font-semibold mt-1">R$ 12.300,00</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-neutral-700">Status do mês:</span>
                    <span className="text-xs font-bold px-2 py-1 bg-amber-100 text-amber-700 rounded-md">Não Pago</span>
                  </div>
                  <button className="w-full mt-2 py-2 border border-neutral-300 rounded-lg text-sm font-medium hover:bg-neutral-50 transition">
                    Enviar Nota Fiscal
                  </button>
                </div>
              </div>
            </section>

            {/* Invoicing Info */}
            <section className="bg-neutral-50 p-6 rounded-2xl border border-neutral-200 text-sm text-neutral-600">
              <h3 className="font-bold text-neutral-900 mb-3">Atenção para Faturamento</h3>
              <p className="mb-2">A nota fiscal referente ao valor mensal deve ser emitida para:</p>
              <div className="bg-white p-3 rounded-lg border border-neutral-200 font-mono text-xs">
                <strong>Iter Marketing Digital Ltda.</strong><br/>
                CNPJ 13.459.657/0001-63<br/>
                Rua Bragança, 184, casa 2<br/>
                Santo André – SP<br/>
                CEP 09181-300
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
}
