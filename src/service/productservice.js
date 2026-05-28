import db from '../data/productosdata.js';

class ProductoService {
  // Trae los juegos de la base de datos
  async getAll() {
    const [filas] = await db.query('SELECT * FROM productos');
    return filas;
  }

  // Busca un juego por su ID
  async getById(id) {
    const [filas] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
    return filas[0] || null;
  }

  // Guarda el juego en la base de datos de Laragon
  async create(data) {
    // Validación por si vienen vacíos
    if (!data.nombre || data.nombre.trim() === "" || !data.precio) {
      return { error: "el nombre y el precio del videojuego son obligatorios" };
    }

    const nombreMinuscula = data.nombre.toLowerCase().trim();
    const precioNumero = Number(data.precio);

    // Inserta los datos de verdad en MySQL
    const [resultado] = await db.query(
      'INSERT INTO productos (nombre, precio) VALUES (?, ?)', 
      [nombreMinuscula, precioNumero]
    );

    return {
      id: resultado.insertId,
      nombre: nombreMinuscula,
      precio: precioNumero
    };
  }
}

export default new ProductoService();