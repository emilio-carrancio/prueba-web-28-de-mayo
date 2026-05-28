import express from 'express';
import mysql from 'mysql2';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 4000; 

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, 'src', 'public')));


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'tienda_videojuegos' 
});

db.connect((err) => {
    if (!err) console.log('Conectado a la base de datos.');
});


app.get('/api/productos', (req, res) => {
    db.query('SELECT * FROM productos', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/productos', (req, res) => {
    const { nombre, precio } = req.body;
    db.query('INSERT INTO productos (nombre, precio) VALUES (?, ?)', [nombre, precio], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ mensaje: 'Guardado', id: result.insertId });
    });
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`SERVIDOR CORRIENDO EXITOSAMENTE`);
    console.log(`Entra aqui para ver tu tienda: http://localhost:${PORT}`);
    console.log(`==================================================\n`);
});


