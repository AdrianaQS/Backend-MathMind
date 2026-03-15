const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()   // ← ESTA LINEA ES CLAVE

app.use(cors())
app.use(express.json())

const usuariosRoutes = require('./routes/usuarios.routes')
app.use('/api/usuarios', usuariosRoutes)

const authRoutes = require('./routes/auth.routes')
app.use('/api/auth', authRoutes)


app.listen(process.env.PORT || 3000, () => {
  console.log('Servidor corriendo en puerto 3000')
})