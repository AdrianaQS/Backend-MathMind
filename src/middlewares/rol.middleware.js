const validarRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(500).json({ mensaje: 'Token no validado' })
    }

    const { rol } = req.usuario

    if (!rolesPermitidos.includes(rol)) {
      return res.status(403).json({ mensaje: 'No tienes permisos para esta acción' })
    }

    next()
  }
}

module.exports = validarRol