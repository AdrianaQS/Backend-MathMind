const jwt = require('jsonwebtoken')

const validarToken = (req, res, next) => {
  const token = req.headers.authorization

  if (!token)
    return res.status(401).json({ mensaje: 'Token requerido' })

  try {
    const decoded = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET)
    req.usuario = decoded
    next()
  } catch (err) {
    res.status(401).json({ mensaje: 'Token inválido' })
  }
}

module.exports = validarToken
