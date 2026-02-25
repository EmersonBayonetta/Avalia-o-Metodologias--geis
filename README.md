🐾 PetHealth Lite
Sistema Simplificado de Gestão para Clínica Veterinária

👥 Equipe: Kauane & Emerson Bayonetta
🎓 Curso: Técnico em Desenvolvimento de Sistemas – RPV 2026
📚 Disciplina: Metodologias Ágeis
⏱️ Duração da Avaliação: 4 horas

📌 Sobre o Projeto

O PetHealth Lite é um MVP (Minimum Viable Product) desenvolvido para organizar o fluxo básico de atendimento da clínica veterinária PetHealth.

O sistema permite:

Cadastro de animais e tutores

Agendamento de consultas com médico veterinário fixo

Visualização/listagem de pacientes cadastrados

Navegação simples via dashboard

O projeto foi planejado e executado utilizando Metodologias Ágeis no GitHub, com organização de backlog, sprints e quadro Kanban.

🧠 Metodologia Ágil Aplicada

O planejamento foi realizado diretamente no GitHub, utilizando:

✅ GitHub Projects (Kanban)

Quadro com colunas:

📝 Todo

🚧 In Progress

✅ Done

Cada funcionalidade desenvolvida foi movida para Done após conclusão.

📋 Estrutura do Backlog

Foram criadas 15 User Stories (Issues) seguindo o padrão:

Como [tipo de usuário], quero [objetivo], para que [benefício].

Cada Issue contém critérios de aceite.

🏁 Organização das Sprints
🚀 Sprint 1 – Cadastro de Pacientes

Objetivo: Implementar cadastro e persistência de pets e tutores.

Criar formulário de cadastro de pet

Criar cadastro de tutor

Validar dados com Zod

Persistir dados no LocalStorage

Confirmar cadastro com feedback visual

🩺 Sprint 2 – Fluxo de Consultas

Objetivo: Implementar agendamento com médico fixo.

Criar formulário de consulta

Criar objeto estático do médico

Associar consulta a um pet

Validar formulário

Persistir consultas

📊 Sprint 3 – Navegação e Dashboard

Objetivo: Implementar navegação e visualização de dados.

Criar Home com cards de navegação

Criar rota de Pets

Criar rota de Consultas

Criar rota de Listagem

Exibir tabela/lista de pets cadastrados

💻 Tecnologias Utilizadas

⚛️ React

🔀 React Router DOM

📝 React Hook Form

🛡️ Zod (validação)

💾 LocalStorage (persistência)

🎨 Componentização

🗂️ GitHub Projects (Kanban)

🏁 GitHub Milestones (Sprints)

🏗️ Estrutura de Telas
🏠 Home

Cards de navegação para:

Cadastro de Pets

Consultas

Listagem

🐶 Página 1 – Pets

Cadastro de Animal

Cadastro de Tutor

Persistência no LocalStorage

🩺 Página 2 – Consultas

Formulário de consulta

Médico fixo (objeto estático no código)

Associação da consulta a um pet cadastrado

📋 Página 3 – Listagem

Tabela ou lista

Exibição de todos os pets cadastrados

📂 Estrutura de Pastas (Sugestão)
src/
 ├── components/
 ├── pages/
 │     ├── Home.jsx
 │     ├── Pets.jsx
 │     ├── Consultas.jsx
 │     └── Listagem.jsx
 ├── routes/
 ├── services/
 ├── utils/
 └── App.jsx
💾 Persistência de Dados

Os dados de Pets e Consultas são armazenados no LocalStorage

O Médico Veterinário é um objeto fixo no código

Exemplo:

const medicoFixo = {
  nome: "Dr. João Silva",
  especialidade: "Clínico Geral Veterinário"
};
📐 Critérios Atendidos
Critério	Status
15 User Stories com critérios de aceite	✅
Organização com Milestones	✅
Kanban atualizado	✅
Rotas React	✅
React Hook Form	✅
Validação com Zod	✅
Uso correto de LocalStorage	✅
Médico fixo implementado	✅
🔎 Como Executar o Projeto
npm install
npm run dev
🔗 Repositório

📌 O repositório é público conforme solicitado pelo professor.
📤 O link será enviado conforme instruções de entrega.

📊 Observação Importante

O histórico de commits demonstra:

Planejamento antes da codificação

Evolução incremental por Sprint

Uso real de metodologia ágil

Movimentação contínua no Kanban

✨ Considerações Finais

O projeto foi desenvolvido seguindo princípios de:

Organização

Planejamento ágil

Entrega incremental

Código limpo e componentizado