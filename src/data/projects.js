/*
  COMO ADICIONAR UM PROJETO:
  1. Escolha o grupo (ou crie um novo grupo copiando o bloco).
  2. Copie um bloco de projeto e altere os dados.
  3. O "slug" deve ser único, sem espaços nem acentos.
  4. Prints: coloque os arquivos em public/images/ e escreva só o nome em "images".
  5. liveUrl é opcional: deixe "" se o projeto não tiver versão online.
*/
export const groups = [
  {
    id: "backend",
    title: "Back-end Java",
    projects: [
      {
        slug: "sistema-de-vendas",
        name: "Sistema de Vendas - API REST",
        summary:
          "API REST em Java 21 e Spring Boot para gerenciar clientes, produtos e vendas, com autenticação, PostgreSQL e documentação Swagger.",
        description:
          "API REST backend desenvolvida em Java 21 e Spring Boot para gerenciamento de operações comerciais, aplicando conceitos usados em aplicações profissionais, como autenticação, segurança, persistência de dados e arquitetura em camadas.\n\n" +
          "Funcionalidades: gerenciamento de clientes, gerenciamento de produtos, operações de vendas, validação de dados, regras de negócio, controle de acesso com autenticação e tratamento de erros.\n\n" +
          "Arquitetura: o projeto segue a organização Controller → Service → Repository → PostgreSQL, com separação de responsabilidades, persistência com Spring Data JPA e documentação dos endpoints com Swagger/OpenAPI. A aplicação também pode ser executada com Docker.\n\n" +
          "Próximas evoluções: ampliar a cobertura de testes, melhorar a documentação da API, evoluir as regras de negócio e aprimorar a arquitetura.",
        techs: [
          "Java 21",
          "Spring Boot",
          "Spring Data JPA",
          "Spring Security",
          "PostgreSQL",
          "Maven",
          "Docker",
          "Swagger",
        ],
        images: [], // ex.: ["vendas-swagger.png"]
        repoUrl: "https://github.com/POLLY1515/Sistema-de-vendas",
        liveUrl: "",
      },
    ],
  },
  {
    id: "frontend",
    title: "Front-end React",
    projects: [
      {
        slug: "meu-portifolio",
        name: "Meu Portfólio",
        summary:
          "Este site: portfólio com React, Vite e Tailwind CSS, com tema claro/escuro e páginas de detalhes dos projetos.",
        description:
          "Portfólio pessoal criado para reunir meus projetos, com menu fixo, tema claro e escuro, animações leves no fundo, janelas que agrupam os projetos e uma página de detalhes para cada um.\n\n" +
          "É um site estático publicado no GitHub Pages. Para adicionar um projeto novo, basta editar um arquivo de dados e publicar de novo.",
        techs: ["React", "Vite", "Tailwind CSS", "React Router", "GitHub Pages"],
        images: [],
        repoUrl: "https://github.com/POLLY1515/MeuPortifolio",
        liveUrl: "https://polly1515.github.io/MeuPortifolio/",
      },
    ],
  },
];

// Lista simples com todos os projetos (usada na página de detalhes)
export const allProjects = groups.flatMap((g) =>
  g.projects.map((p) => ({ ...p, group: g.title }))
);