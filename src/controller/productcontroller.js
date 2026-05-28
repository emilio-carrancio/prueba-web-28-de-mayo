import productoService from '../services/productservice.js';

export const listarProductos = (req, res) => {
  const lista = productoService.getAll();
  res.json(lista);
};

export const obtenerProductoPorId = (req, res) => {
  const producto = productoService.getById(req.params.id);
  res.json(producto);
};

export const crearProducto = (req, res) => {
  const resultado = productoService.create(req.body);
  res.json(resultado);
};