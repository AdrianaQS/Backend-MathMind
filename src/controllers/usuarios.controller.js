const pool = require('../db/connection')
const bcrypt = require('bcryptjs')

// crear usuario
const crearUsuario = async (req, res) => {
    try {
        const { codigo, password, correo, rol } = req.body
    
        const hash = await bcrypt.hash(password, 10)
    
        const result = await pool.query(
          `INSERT INTO Usuario (codigo, password, correo, rol)
           VALUES ($1,$2,$3,$4) RETURNING *`,
          [codigo, hash, correo, rol]
        )
    
        res.json(result.rows[0])
      } catch (error) {
        res.status(500).json({ error: error.message })
      }
    }

// listar usuarios
const listarUsuarios = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuario')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// cambiar rol
const cambiarRol = async (req, res) => {
  try {
    const { id } = req.params
    const { rol } = req.body

    await pool.query(
      `UPDATE Usuario SET rol=$1 WHERE idUsuario=$2`,
      [rol, id]
    )

    res.json({ mensaje: 'Rol actualizado' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// cambiar estado
const cambiarEstado = async (req, res) => {
  try {
    const { id } = req.params
    const { estado } = req.body

    await pool.query(
      `UPDATE Usuario SET estado=$1 WHERE idUsuario=$2`,
      [estado, id]
    )

    res.json({ mensaje: 'Estado actualizado' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = {
  crearUsuario,
  listarUsuarios,
  cambiarRol,
  cambiarEstado
}
