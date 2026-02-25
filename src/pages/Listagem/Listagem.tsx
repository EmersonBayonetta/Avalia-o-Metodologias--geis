import { useState } from "react";


export function Listagem() {
  const [pets, setPets] = useState(() => {
    const data = localStorage.getItem("@clinic:pets");
    return data ? JSON.parse(data) : [];
  });

  function remover(id: string) {
    const updated = pets.filter((p: any) => p.id !== id);
    setPets(updated);
    localStorage.setItem("@clinic:pets", JSON.stringify(updated));
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-zinc-50 p-6">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <h1 className="text-2xl font-semibold text-zinc-900">
          Pacientes Cadastrados
        </h1>

        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          {pets.length === 0 ? (
            <div className="p-6 text-zinc-600">
              Nenhum pet cadastrado.
            </div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-zinc-100 text-sm text-zinc-700">
                <tr>
                  <th className="p-4">Pet</th>
                  <th className="p-4">Espécie</th>
                  <th className="p-4">Idade</th>
                  <th className="p-4">Tutor</th>
                  <th className="p-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {pets.map((p: any) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-4 font-medium text-zinc-900">
                      {p.nome}
                    </td>
                    <td className="p-4 text-zinc-700">
                      {p.especie}
                    </td>
                    <td className="p-4 text-zinc-700">
                      {p.idade}
                    </td>
                    <td className="p-4 text-zinc-700">
                      {p.tutor?.nome}{" "}
                      <span className="text-zinc-400">•</span>{" "}
                      {p.tutor?.telefone}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => remover(p.id)}
                        className="rounded-lg border px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                      >
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}