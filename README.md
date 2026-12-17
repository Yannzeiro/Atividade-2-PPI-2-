# AtividadeRoutes — Modularização com express.Router()

Projeto da atividade prática de Programação para Internet II, com rotas separadas para usuários, produtos e pedidos.

## Requisitos

- Node.js e npm instalados.

## Como executar

No terminal, entre na pasta `AtividadeRoutes` e execute:

```bash
npm install
npm start
```

O servidor ficará disponível em `http://localhost:8080`.

Para encerrar, pressione `Ctrl + C` no terminal.

## Rotas para testar

| Método | Endereço | Resposta esperada |
|---|---|---|
| GET | `/` | Servidor de e-commerce online! |
| GET | `/usuarios` | Lista de todos os usuários cadatrados |
| GET | `/usuarios/perfil` | Página de perfil do usuário logado |
| GET | `/usuarios/login` | Formulário de login de usuários |
| GET | `/usuarios/123` | Detalhes do usuário com ID: 123 |
| GET | `/produtos` | Catálogo de produtos disponíveis |
| GET | `/produtos/promocoes` | Lista de produtos em promoção |
| GET | `/produtos/categoria/informatica` | Filtrando produtos pela categoria: informatica |
| GET | `/pedidos` | Lista geral de pedidos realizados |
| GET | `/pedidos/meus-pedidos` | Histórico de pedidos do cliente |
| GET | `/pedidos/status/PED-99` | Consultando status do pedido número: PED-99 |

Qualquer endereço não mapeado retorna HTTP 404 com a mensagem `Recurso não encontrado no servidor!`.

## Estrutura

```text
AtividadeRoutes/
├── .gitignore
├── README.md
├── package.json
├── index.js
└── routes/
    ├── usuariosRoutes.js
    ├── produtosRoutes.js
    └── pedidosRoutes.js
```

## Enviar para o GitHub

Dentro da pasta do projeto, execute:

```bash
git init
git add .
git commit -m "feat: implementa rotas modulares com Express"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/AtividadeRoutes.git
git push -u origin main
```

Substitua a URL do `git remote add origin` pela URL do repositório criado na sua conta do GitHub. A pasta `node_modules` está no `.gitignore` e não será enviada.
