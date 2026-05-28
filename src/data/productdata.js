import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      // Usuario por defecto de Laragon
  password: '',      // Contraseña vacía por defecto de Laragon
  database: 'tienda_videojuegos' // La base de datos que creamos
});

export default pool;