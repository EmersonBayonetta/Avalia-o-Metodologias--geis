import { Link } from "react-router-dom";

export function Home() {
  const cards = [
    { title: "Pacientes", desc: "Cadastrar pet e tutor", to: "/Pacientes" },
    { title: "Consultas", desc: "Agendar consulta para um pet", to: "/consultas" },
    { title: "Listagem", desc: "Ver todos os pets cadastrados", to: "/listagem" },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-zinc-50 p-6">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-zinc-900">Portal da Clínica</h1>
          <p className="text-zinc-600">Acesse rapidamente as funcionalidades.</p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-zinc-900">{c.title}</h2>
              <p className="mt-1 text-sm text-zinc-600">{c.desc}</p>
              <span className="mt-4 inline-block text-sm font-medium text-zinc-100 rounded-xl bg-green-500 p-2">
                Acessar →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}