const express = require('express');
const db = require('./database.js');
const app = express();
const port = 3000;

app.use(express.json());

// Ruta para crear un nuevo producto
app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body;
  if (!nombre || !precio) {
    return res.status(400).json({ error: 'Nombre y precio son campos obligatorios.' });
  }

  const sql = 'INSERT INTO productos (nombre, precio) VALUES (?, ?)';
  db.run(sql, [nombre, precio], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      message: 'Producto creado exitosamente',
      id: this.lastID
    });
  });
});

// Ruta para obtener todos los productos
app.get('/productos', (req, res) => {
  const sql = 'SELECT * FROM productos';
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({
      productos: rows
    });
  });
});

// Ruta para obtener un producto por ID
app.get('/productos/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM productos WHERE id = ?';
  db.get(sql, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({
      producto: row
    });
  });
});

// Ruta para actualizar un producto
app.put('/productos/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, precio } = req.body;
  const sql = 'UPDATE productos SET nombre = ?, precio = ? WHERE id = ?';
  db.run(sql, [nombre, precio, id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({
      message: 'Producto actualizado exitosamente',
      cambios: this.changes
    });
  });
});

// Ruta para eliminar un producto
app.delete('/productos/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM productos WHERE id = ?';
  db.run(sql, [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({
      message: 'Producto eliminado exitosamente',
      cambios: this.changes
    });
  });
});

app.listen(port, () => {
  console.log(`API REST escuchando en http://localhost:${port}`);
});