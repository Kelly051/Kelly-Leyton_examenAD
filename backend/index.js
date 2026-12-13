require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Joi = require('joi');
const knexConfig = require('./knexfile');

const db = require('knex')({
  ...knexConfig.development,
  connection: {
    ...knexConfig.development.connection,
    connectTimeout: 5000,
    allowPublicKeyRetrieval: true
  },
  pool: { min: 0, max: 10 },
  acquireConnectionTimeout: 10000
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const paisSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(100).required().messages({
    'string.empty': 'El nombre es obligatorio',
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'any.required': 'El nombre es obligatorio'
  }),
  codigo_iso: Joi.string().trim().uppercase().min(2).max(3).required().messages({
    'string.empty': 'El código ISO es obligatorio',
    'string.min': 'El código ISO debe tener 2 o 3 letras',
    'string.max': 'El código ISO debe tener máximo 3 letras',
    'any.required': 'El código ISO es obligatorio'
  }),
  capital: Joi.string().trim().min(2).max(100).required().messages({
    'string.empty': 'La capital es obligatoria',
    'any.required': 'La capital es obligatoria'
  }),
  continente: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'El continente es obligatorio',
    'any.required': 'El continente es obligatorio'
  }),
  moneda: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'La moneda es obligatoria',
    'any.required': 'La moneda es obligatoria'
  }),
  idioma: Joi.string().trim().min(2).max(60).required().messages({
    'string.empty': 'El idioma es obligatorio',
    'any.required': 'El idioma es obligatorio'
  })
});

function manejarErrorDb(res, err) {
  console.error('Error en backend:', err.code || err.message);
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(400).json({ error: 'Ya existe un país con ese código ISO' });
  }
  const erroresConexion = [
    'ECONNREFUSED',
    'ETIMEDOUT',
    'ENOTFOUND',
    'ECONNRESET',
    'PROTOCOL_CONNECTION_LOST',
    'EHOSTUNREACH',
    'ENETUNREACH'
  ];
  if (erroresConexion.includes(err.code) || err.name === 'KnexTimeoutError') {
    return res.status(503).json({
      error: 'Base de datos no disponible temporalmente. Intenta de nuevo en unos segundos.'
    });
  }
  return res.status(503).json({
    error: 'Servicio temporalmente no disponible: ' + err.message
  });
}

app.get('/api', (req, res) => {
  res.json({ mensaje: 'API de Gestión de Países funcionando correctamente' });
});

app.get('/api/salud', async (req, res) => {
  try {
    await db.raw('SELECT 1');
    res.json({ backend: 'ok', mysql: 'conectado' });
  } catch (err) {
    res.status(503).json({
      backend: 'ok',
      mysql: 'desconectado',
      error: 'No hay conexión con MySQL'
    });
  }
});

app.get('/api/pais', async (req, res) => {
  try {
    const paises = await db('paises').select('*').orderBy('id', 'asc');
    res.json(paises);
  } catch (err) {
    manejarErrorDb(res, err);
  }
});

app.get('/api/pais/:id', async (req, res) => {
  try {
    const pais = await db('paises').where({ id: req.params.id }).first();
    if (!pais) {
      return res.status(404).json({ error: 'País no encontrado' });
    }
    res.json(pais);
  } catch (err) {
    manejarErrorDb(res, err);
  }
});

app.post('/api/pais', async (req, res) => {
  const { error, value } = paisSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      error: 'Datos inválidos',
      detalles: error.details.map((d) => d.message)
    });
  }
  try {
    const [id] = await db('paises').insert(value);
    const nuevo = await db('paises').where({ id }).first();
    res.status(201).json(nuevo);
  } catch (err) {
    manejarErrorDb(res, err);
  }
});

app.put('/api/pais/:id', async (req, res) => {
  const { error, value } = paisSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      error: 'Datos inválidos',
      detalles: error.details.map((d) => d.message)
    });
  }
  try {
    const actualizados = await db('paises').where({ id: req.params.id }).update(value);
    if (!actualizados) {
      return res.status(404).json({ error: 'País no encontrado' });
    }
    const pais = await db('paises').where({ id: req.params.id }).first();
    res.json(pais);
  } catch (err) {
    manejarErrorDb(res, err);
  }
});

app.delete('/api/pais/:id', async (req, res) => {
  try {
    const eliminados = await db('paises').where({ id: req.params.id }).del();
    if (!eliminados) {
      return res.status(404).json({ error: 'País no encontrado' });
    }
    res.json({ mensaje: 'País eliminado correctamente' });
  } catch (err) {
    manejarErrorDb(res, err);
  }
});

async function iniciar() {
  try {
    console.log('Ejecutando migraciones...');
    await db.migrate.latest();
    console.log('Ejecutando seed...');
    await db.seed.run();
    app.listen(PORT, () => {
      console.log(`Backend escuchando en http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('Error al iniciar:', err);
    process.exit(1);
  }
}

iniciar();
