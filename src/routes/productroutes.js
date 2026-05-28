import express from 'express';
import { listarProductos, obtenerProductoPorId, crearProducto } from '../controllers/productcontroller.js';

const router = express.Router();

router.get('/', listarProductos);
router.get('/:id', obtenerProductoPorId);
router.post('/', crearProducto);

export default router; 
