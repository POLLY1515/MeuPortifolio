/*
  COMO ADICIONAR UM PROJETO:
  1. Escolha o grupo (ou crie um novo grupo copiando o bloco).
  2. Copie um bloco de projeto e altere os dados.
  3. O "slug" deve ser único, sem espaços nem acentos (ex.: "api-tarefas").
  4. Prints: coloque os arquivos em public/images/ e escreva só o nome em "images".
  5. liveUrl é opcional: deixe "" se o projeto não tiver versão online.
*/
export const groups = [
  {
    id: "backend",
    title: "Back-end Java",
    projects: [
      {
        slug: "api-tarefas",
        name: "API de Tarefas",
        summary:
          "API REST com Spring Boot e PostgreSQL para gerenciar tarefas, com autenticação JWT.",
        description:
          "Aqui vai a descrição completa: qual problema o projeto resolve, como foi estruturado, desafios e o que você aprendeu.\n\nUse uma linha em branco para criar novos parágrafos.",
        techs: ["Java", "Spring Boot", "PostgreSQL", "JWT"],
        images: [], // ex.: ["api-tarefas-1.png", "api-tarefas-2.png"]
        repoUrl: "https://github.com/seu-usuario/api-tarefas",
        liveUrl: "",
      },
      {
        slug: "sistema-biblioteca",
        name: "Sistema de Biblioteca",
        summary: "CRUD de livros e empréstimos usando Spring Data JPA.",
        description:
          "Descrição completa do sistema de biblioteca: funcionalidades, regras de negócio e tecnologias usadas.",
        techs: ["Java", "Spring Data JPA", "PostgreSQL"],
        images: [],
        repoUrl: "https://github.com/seu-usuario/biblioteca",
        liveUrl: "",
      },
    ],
  },
  {
    id: "frontend",
    title: "Front-end React",
    projects: [
      {
        slug: "dashboard",
        name: "Dashboard",
        summary: "Painel com gráficos e filtros consumindo uma API REST.",
        description:
          "Descrição completa do dashboard: telas, bibliotecas de gráficos, integração com a API.",
        techs: ["React", "Tailwind", "REST"],
        images: [],
        repoUrl: "https://github.com/seu-usuario/dashboard",
        liveUrl: "https://seu-usuario.github.io/dashboard/",
      },
    ],
  },
];

// Lista simples com todos os projetos (usada na página de detalhes)
export const allProjects = groups.flatMap((g) =>
  g.projects.map((p) => ({ ...p, group: g.title }))
);