# 🔐 Auth Backend

Uma API simples de autenticação e gerenciamento de usuários construída com Express, Prisma e PostgreSQL. Conta com Middleware de autenticação, validando o JWT nas requisições.

---

## ✅ Visão geral

- **Linguagens**: TypeScript (executado com `tsx` em modo watch)
- **Framework**: Express
- **ORM**: Prisma (PostgreSQL)
- **Autenticação**: Token JWT e bcrypt para hash de senhas
- **Validação**: Zod

---

## 🧩 Funcionalidades

- Listar usuários (protegido)
- Obter usuário por ID (protegido)
- Criar usuário
- Atualizar usuário (protegido)
- Atualizar token do usuário (protegido)
- Deletar usuário (protegido)

---

## 🚀 Como rodar localmente

1. Instale dependências

```powershell
npm install
```

2. Configure o arquivo `.env` (exemplo abaixo)

3. Aplique as migrations do Prisma

```powershell
npx prisma migrate dev
```

4. Inicie o servidor

```powershell
npm run server
```

O servidor irá rodar na porta configurada em `process.env.PORT`.

---

## ⚙️ Variáveis de Ambiente

> Renomeie o arquivo `.envExample` para `.env` e faça os ajustes necessários.
---

## 🔁 Endpoints

Observação: rotas protegidas exigem header `Authorization: Bearer <token>` (token armazenado no campo `token` da tabela `User`).

- **GET** /users — Listar todos os usuários (protegido)
- **GET** /user/:id — Obter usuário por id (protegido)
- **POST** /user — Criar usuário (body: `{ email, password, name }`)
- **POST** /user/email — Buscar por email (body: `{ email }`)
- **POST** /user/token — Buscar por token (protegido) (body: `{ token }`)
- PUT /user/:id — Atualizar usuário (protegido) (body: atributos a alterar)
- PUT /user/:id/token — Atualizar token (protegido) (body: `{ email, token }`)
- **DELETE** /user/:id — Deletar usuário (protegido)

---

## 🔒 Notas de segurança

- Senhas são armazenadas como hash usando `bcryptjs`.
- Valide entradas com Zod antes de atualizar/criar dados sensíveis.

