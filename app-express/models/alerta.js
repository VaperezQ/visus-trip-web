// Modelo de alertas: todas las consultas a la tabla alertas (Turno 2 · Juan)
const pool = require('../config/db');

// Sin login en esta fase: las alertas pertenecen al usuario de prueba.
const USUARIO_ID = Number(process.env.USUARIO_ID || 1);

async function listar() {
  const [filas] = await pool.execute(
    'SELECT id, origen, destino, fecha, tipo, comentarios FROM alertas WHERE usuario_id = ? ORDER BY id DESC',
    [USUARIO_ID]
  );
  return filas;
}

async function buscarPorId(id) {
  const [filas] = await pool.execute(
    'SELECT id, origen, destino, fecha, tipo, comentarios FROM alertas WHERE id = ? AND usuario_id = ?',
    [Number(id), USUARIO_ID]
  );
  return filas[0] || null;
}

async function crear(datos) {
  const [resultado] = await pool.execute(
    'INSERT INTO alertas (usuario_id, origen, destino, fecha, tipo, comentarios) VALUES (?, ?, ?, ?, ?, ?)',
    [USUARIO_ID, datos.origen, datos.destino, datos.fecha || null, datos.tipo, datos.comentarios]
  );
  return resultado.insertId;
}

async function actualizar(id, datos) {
  const [resultado] = await pool.execute(
    'UPDATE alertas SET origen = ?, destino = ?, fecha = ?, tipo = ?, comentarios = ? WHERE id = ? AND usuario_id = ?',
    [datos.origen, datos.destino, datos.fecha || null, datos.tipo, datos.comentarios, Number(id), USUARIO_ID]
  );
  return resultado.affectedRows > 0;
}

async function eliminar(id) {
  const [resultado] = await pool.execute(
    'DELETE FROM alertas WHERE id = ? AND usuario_id = ?',
    [Number(id), USUARIO_ID]
  );
  return resultado.affectedRows > 0;
}

module.exports = { listar, buscarPorId, crear, actualizar, eliminar };
