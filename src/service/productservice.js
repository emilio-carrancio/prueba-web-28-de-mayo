import productoService from '../services/productservice.js';

// Controlador para listar todos los productos
export const listarProductos = (req, res) => {
  const lista = productoService.getAll();
  res.json(lista);
};

// Controlador para buscar un producto por su ID en la URL
export const obtenerProductoPorId = (req, res) => {
  const producto = productoService.getById(req.params.id);
  res.json(producto);
};

// Controlador para recibir los datos del formulario y crear el producto
export const crearProducto = (req, res) => {
  const resultado = productoService.create(req.body);
  res.json(resultado);
};