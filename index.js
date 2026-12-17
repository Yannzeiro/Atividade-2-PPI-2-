import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import usuariosRoutes from './routes/usuariosRoutes.js';
import produtosRoutes from './routes/produtosRoutes.js';
import pedidosRoutes from './routes/pedidosRoutes.js';

const app = express();
const PORT = 8080;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Permite que o servidor receba dados em formato JSON.
app.use(express.json());

// Disponibiliza os arquivos públicos do frontend.
app.use('/public', express.static(path.join(__dirname, 'public')));

// Rota principal exigida na atividade.
app.get('/', (req, res) => {
  res.send('Servidor de e-commerce online!');
});

// Rota de acesso ao painel administrativo.
app.get('/painel', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Acopla os módulos de rotas aos seus respectivos prefixos.
app.use('/usuarios', usuariosRoutes);
app.use('/produtos', produtosRoutes);
app.use('/pedidos', pedidosRoutes);

// Middleware para endereços que não correspondem a nenhuma rota.
app.use((req, res) => {
  res.status(404).send('Recurso não encontrado no servidor!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Painel administrativo: http://localhost:${PORT}/painel`);
});
