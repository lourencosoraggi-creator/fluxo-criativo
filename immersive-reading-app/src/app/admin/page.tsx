import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 p-8 md:p-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white">Administração do Sistema</h1>
            <p className="text-neutral-400 mt-2">Gestão financeira, clientes, autores e planos.</p>
          </div>
          <Link href="/" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
            &larr; Voltar ao App
          </Link>
        </header>

        {/* Top KPIs */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-neutral-800 p-6 rounded-2xl border border-neutral-700">
            <h3 className="text-neutral-400 text-sm font-medium">Faturamento Mensal</h3>
            <p className="text-3xl font-bold mt-2">R$ 45.200</p>
            <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">↑ 12% vs último mês</p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-2xl border border-neutral-700">
            <h3 className="text-neutral-400 text-sm font-medium">Lucro Líquido</h3>
            <p className="text-3xl font-bold mt-2">R$ 18.500</p>
            <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">↑ 8% vs último mês</p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-2xl border border-neutral-700">
            <h3 className="text-neutral-400 text-sm font-medium">Leitores Ativos</h3>
            <p className="text-3xl font-bold mt-2">1.204</p>
            <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">↑ 45 novos este mês</p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-2xl border border-neutral-700">
            <h3 className="text-neutral-400 text-sm font-medium">Escritores</h3>
            <p className="text-3xl font-bold mt-2">84</p>
            <p className="text-neutral-500 text-sm mt-2">12 aguardando pagamento</p>
          </div>
        </section>

        {/* Tables Area */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Escritores a Pagar */}
          <section className="bg-neutral-800 rounded-2xl border border-neutral-700 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-neutral-700 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white">Pagamentos Pendentes (Escritores)</h2>
              <button className="text-sm text-indigo-400 hover:text-indigo-300">Ver todos</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-neutral-900/50 text-neutral-400">
                  <tr>
                    <th className="p-4 font-medium">Nome</th>
                    <th className="p-4 font-medium">Livros Lidos</th>
                    <th className="p-4 font-medium">Valor Devido</th>
                    <th className="p-4 font-medium">NF Recebida?</th>
                    <th className="p-4 font-medium">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-700">
                  <tr className="hover:bg-neutral-700/50 transition-colors">
                    <td className="p-4">Maria S. Silva</td>
                    <td className="p-4">250</td>
                    <td className="p-4 text-emerald-400 font-medium">R$ 1.250,00</td>
                    <td className="p-4"><span className="px-2 py-1 rounded bg-emerald-950 text-emerald-400 text-xs">Sim</span></td>
                    <td className="p-4"><button className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded text-xs transition">Marcar Pago</button></td>
                  </tr>
                  <tr className="hover:bg-neutral-700/50 transition-colors">
                    <td className="p-4">João B. Mendes</td>
                    <td className="p-4">120</td>
                    <td className="p-4 text-emerald-400 font-medium">R$ 600,00</td>
                    <td className="p-4"><span className="px-2 py-1 rounded bg-rose-950 text-rose-400 text-xs">Não</span></td>
                    <td className="p-4"><button className="bg-neutral-600 cursor-not-allowed text-neutral-400 px-3 py-1 rounded text-xs transition">Aguardando NF</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Últimos Assinantes */}
          <section className="bg-neutral-800 rounded-2xl border border-neutral-700 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-neutral-700 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white">Clientes Recentes</h2>
              <button className="text-sm text-indigo-400 hover:text-indigo-300">Ver clientes</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-neutral-900/50 text-neutral-400">
                  <tr>
                    <th className="p-4 font-medium">Nome</th>
                    <th className="p-4 font-medium">Plano</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium">Contato</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-700">
                  <tr className="hover:bg-neutral-700/50 transition-colors">
                    <td className="p-4">Ana Clara P.</td>
                    <td className="p-4"><span className="text-amber-400">Ouro</span></td>
                    <td className="p-4"><span className="px-2 py-1 rounded bg-emerald-950 text-emerald-400 text-xs">Ativo</span></td>
                    <td className="p-4"><button className="text-neutral-400 hover:text-white transition">WhatsApp</button></td>
                  </tr>
                  <tr className="hover:bg-neutral-700/50 transition-colors">
                    <td className="p-4">Carlos E.</td>
                    <td className="p-4"><span className="text-cyan-400">Diamante</span></td>
                    <td className="p-4"><span className="px-2 py-1 rounded bg-rose-950 text-rose-400 text-xs">Bloqueado</span></td>
                    <td className="p-4"><button className="text-neutral-400 hover:text-white transition">WhatsApp</button></td>
                  </tr>
                  <tr className="hover:bg-neutral-700/50 transition-colors">
                    <td className="p-4">Fernanda M.</td>
                    <td className="p-4"><span className="text-neutral-300">Uno</span></td>
                    <td className="p-4"><span className="px-2 py-1 rounded bg-emerald-950 text-emerald-400 text-xs">Ativo</span></td>
                    <td className="p-4"><button className="text-neutral-400 hover:text-white transition">WhatsApp</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
