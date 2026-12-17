import { Router } from 'express';

const router = Router();

// GET /pedidos
router.get('/', (req, res) => {
  res.send('Lista geral de pedidos realizados');
});

// GET /pedidos/meus-pedidos
router.get('/meus-pedidos', (req, res) => {
  res.send('Histórico de pedidos do cliente');
});

// GET /pedidos/status/:codigo
router.get('/status/:codigo', (req, res) => {
  const { codigo } = req.params;
  res.send(`Consultando status do pedido número: ${codigo}`);
});

export default router;
