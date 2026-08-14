# hol-copilot-lab

Este projeto é um exemplo prático de aplicação de loja online criada com React, TypeScript e Vite. O objetivo é aprender a desenvolver uma interface moderna de e-commerce, com catálogo de produtos, carrinho, checkout e área administrativa.

## ✅ O que você precisa ter instalado

Antes de começar, certifique-se de que seu computador já tem:

- Node.js 18 ou superior
- npm (normalmente vem junto com o Node.js)
- VS Code ou outro editor de código
- Git (opcional, mas útil para clonar o projeto)

Se você ainda não tem o Node.js instalado, baixe e instale primeiro no site oficial:
https://nodejs.org/

---

## 🚀 Como iniciar o projeto

Siga os passos abaixo no terminal:

1. Abra o terminal e entre na pasta do repositório:

```bash
cd copilot-ex-bra-ux
```

2. Entre na pasta da aplicação:

```bash
cd eCommApp
```

3. Instale as dependências do projeto:

```bash
npm install
```

4. Inicie o projeto em modo de desenvolvimento:

```bash
npm run dev
```

5. Depois que o servidor subir, abra no navegador:

```bash
http://localhost:5173
```

> Se a porta 5173 estiver ocupada, o Vite pode escolher outra porta automaticamente. Basta seguir o endereço mostrado no terminal.

---

## 🧩 Estrutura do projeto

A estrutura principal do repositório é esta:

```text
copilot-ex-bra-ux/
├── .github/                 # Configurações e automatizações do GitHub
├── AdditionalLearning/      # Conteúdos extras de aprendizado
├── Instructions/            # Laboratórios e materiais do curso
├── media/                  # Imagens e arquivos de mídia
├── eCommApp/               # Aplicação principal
│   ├── public/
│   │   └── products/       # Dados dos produtos em formato JSON
│   ├── src/
│   │   ├── components/     # Componentes visuais da aplicação
│   │   ├── context/        # Contextos globais do app
│   │   ├── test/           # Configuração de testes
│   │   ├── types/          # Tipos do TypeScript
│   │   ├── utils/          # Funções auxiliares
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   └── README.md
├── README.md
├── masterdoc.json
├── .gitignore
└── package-lock.json
```

---

## 🛠️ O que está sendo usado no projeto

Este app usa as seguintes tecnologias:

- React
- TypeScript
- Vite
- React Router
- Vitest
- Testing Library
- ESLint
- CSS para estilos da interface

Em outras palavras, você está trabalhando com uma aplicação frontend moderna, organizada em componentes e pronta para crescer.

---

## 🧪 Como rodar os testes

Para executar os testes do projeto, use:

```bash
cd eCommApp
npm run test:run
```

Se quiser gerar um relatório de cobertura:

```bash
cd eCommApp
npm run test:coverage
```

Esses testes ajudam a validar que a aplicação continua funcionando conforme o esperado.

---

## 🔍 Scripts importantes

Dentro da pasta `eCommApp`, você pode usar:

```bash
npm run dev
```

Inicia o app localmente.

```bash
npm run build
```

Cria a versão final otimizada para produção.

```bash
npm run preview
```

Abre uma prévia da build gerada.

```bash
npm run lint
```

Verifica erros e boas práticas no código.

---

## ✅ Observações importantes

- O projeto principal está dentro da pasta `eCommApp`.
- Os dados dos produtos ficam em arquivos JSON, na pasta `public/products`.
- A estrutura foi organizada para facilitar estudo e manutenção.
- Este repositório funciona muito bem como base para aprender React, componentes e fluxo de trabalho em projetos reais.

---

## 📄 Licença

Este projeto não possui uma licença específica definida no momento.  
Se você for publicar ou compartilhar o projeto publicamente, vale adicionar uma licença, como a MIT.

Exemplo:

```json
{
  "license": "MIT"
}
```

---

## 📌 Resumo rápido

Se você quiser rodar o projeto do zero, o passo principal é:

```bash
cd copilot-ex-bra-ux/eCommApp
npm install
npm run dev
```

Depois é só abrir o navegador na URL mostrada no terminal.

Este guia foi pensado para ser mais simples e amigável para quem está começando no desenvolvimento web.
