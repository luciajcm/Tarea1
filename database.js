const sqlite3 = require('sqlite3').verbose();
const dbName = 'mi_base_de_datos.db';

const db = new sqlite3.Database(dbName, (err) => {
  if (err) {
    console.error(`Error al conectar con la base de datos: ${err.message}`);
  } else {
    console.log('Conectado a la base de datos SQLite.');
    db.run(`CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      precio REAL
    )`, (err) => {
      if (err) {
        console.error(`Error al crear la tabla 'productos': ${err.message}`);
      } else {
        console.log('La tabla "productos" ha sido creada o ya existe.');
      }
    });
  }
});

module.exports = db;