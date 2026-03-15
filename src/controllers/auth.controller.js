const pool = require('../db/connection')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const login = async (req, res) => {
  try {
    const { correo, password } = req.body

    const result = await pool.query(
      `SELECT * FROM Usuario WHERE correo=$1`,
      [correo]
    )

    if (result.rows.length === 0)
      return res.status(400).json({ mensaje: 'Usuario no existe' })

    const usuario = result.rows[0]

    const valid = await bcrypt.compare(password, usuario.password)

    if (!valid)
      return res.status(400).json({ mensaje: 'Password incorrecto' })

    const token = jwt.sign(
      {
        idUsuario: usuario.idusuario,
        rol: usuario.rol
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES }
    )

    res.json({ token, rol: usuario.rol })

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = { login }
