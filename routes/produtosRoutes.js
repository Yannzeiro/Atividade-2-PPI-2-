import { Router } from 'express';

const router = Router();

// GET /produtos
router.get('/', (req, res) => {
  res.send('Catálogo de produtos disponíveis');
});

// GET /produtos/promocoes
router.get('/promocoes', (req, res) => {
  res.send('Lista de produtos em promoção');
});

// GET /produtos/categoria/:nomeCategoria
router.get('/categoria/:nomeCategoria', (req, res) => {
  const { nomeCategoria } = req.params;
  res.send(`Filtrando produtos pela categoria: ${nomeCategoria}`);
});

export default router;
