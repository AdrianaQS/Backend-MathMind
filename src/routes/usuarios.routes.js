const express = require('express')
const router = express.Router()
const usuariosController = require('../controllers/usuarios.controller')
const validarToken = require('../middlewares/auth.middleware')
const validarRol = require('../middlewares/rol.middleware')

router.post('/', usuariosController.crearUsuario)

// Solo Admin puede listar usuarios
router.get(
    '/',
    validarToken,
    validarRol('Admin'),
    usuariosController.listarUsuarios
  )

router.put('/:id/rol', usuariosController.cambiarRol)
router.patch('/:id/estado', usuariosController.cambiarEstado)

module.exports = router
