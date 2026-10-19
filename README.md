# Expenses Bank

Aplicação web de controle financeiro desenvolvida com React, TypeScript e Firebase, permitindo registrar receitas e despesas e acompanhar o saldo e as movimentações financeiras.

## Demonstração

**[Acessar Expenses Bank](https://expenses-bank-max.vercel.app/)**

## Funcionalidades

- Cadastro e autenticação de usuários com Firebase Authentication.
- Registro de receitas e despesas.
- Informações de transações, incluindo descrição, valor, categoria, data e método de pagamento.
- Identificação de transações recorrentes e de seu estado de pagamento.
- Visualização do saldo calculado a partir das transações.
- Exibição das transações mais recentes.
- Consulta do extrato financeiro.
- Armazenamento de transações no Cloud Firestore, associadas ao usuário autenticado.

## Tecnologias utilizadas

- React
- TypeScript
- Firebase Authentication
- Cloud Firestore
- React Router DOM
- Vite
- React Icons
- CSS

## Executar localmente

### Pré-requisitos

- Node.js e npm instalados.
- Um projeto Firebase configurado com Authentication e Cloud Firestore.

### 1. Clone o repositório

```bash
git clone https://github.com/maxsueldev/expenses-bank.git
```

### 2. Acesse a pasta do projeto

```bash
cd expenses-bank
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure o Firebase

Crie um arquivo `.env` na raiz do projeto com as variáveis utilizadas pela aplicação:

```env
VITE_FIREBASE_API_KEY=sua_api_key
VITE_FIREBASE_AUTH_DOMAIN=seu_auth_domain
VITE_FIREBASE_PROJECT_ID=seu_project_id
VITE_FIREBASE_STORAGE_BUCKET=seu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
VITE_FIREBASE_APP_ID=seu_app_id
```

Substitua os valores de exemplo pelos dados de configuração do seu próprio projeto Firebase. Ative os métodos de autenticação necessários e configure o Cloud Firestore.

Não publique credenciais privadas ou arquivos de configuração que contenham segredos.

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para acessar a aplicação.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Executa a verificação TypeScript e gera a versão de produção. |
| `npm run lint` | Executa o ESLint. |
| `npm run preview` | Permite visualizar localmente a versão compilada. |

## Objetivo do projeto

Projeto pessoal de estudo e prática de desenvolvimento Front-End, com foco em React, TypeScript, autenticação, gerenciamento de estado e integração com serviços do Firebase.
