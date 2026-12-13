exports.seed = async function (knex) {
  const existing = await knex('paises').count('id as total').first();
  if (Number(existing.total) > 0) {
    return;
  }

  await knex('paises').insert([
    { nombre: 'Ecuador', codigo_iso: 'ECU', capital: 'Quito', continente: 'América del Sur', moneda: 'Dólar estadounidense', idioma: 'Español' },
    { nombre: 'Colombia', codigo_iso: 'COL', capital: 'Bogotá', continente: 'América del Sur', moneda: 'Peso colombiano', idioma: 'Español' },
    { nombre: 'Perú', codigo_iso: 'PER', capital: 'Lima', continente: 'América del Sur', moneda: 'Sol', idioma: 'Español' },
    { nombre: 'España', codigo_iso: 'ESP', capital: 'Madrid', continente: 'Europa', moneda: 'Euro', idioma: 'Español' },
    { nombre: 'México', codigo_iso: 'MEX', capital: 'Ciudad de México', continente: 'América del Norte', moneda: 'Peso mexicano', idioma: 'Español' },
    { nombre: 'Argentina', codigo_iso: 'ARG', capital: 'Buenos Aires', continente: 'América del Sur', moneda: 'Peso argentino', idioma: 'Español' },
    { nombre: 'Chile', codigo_iso: 'CHL', capital: 'Santiago', continente: 'América del Sur', moneda: 'Peso chileno', idioma: 'Español' },
    { nombre: 'Brasil', codigo_iso: 'BRA', capital: 'Brasilia', continente: 'América del Sur', moneda: 'Real brasileño', idioma: 'Portugués' },
    { nombre: 'Estados Unidos', codigo_iso: 'USA', capital: 'Washington D. C.', continente: 'América del Norte', moneda: 'Dólar estadounidense', idioma: 'Inglés' },
    { nombre: 'Japón', codigo_iso: 'JPN', capital: 'Tokio', continente: 'Asia', moneda: 'Yen japonés', idioma: 'Japonés' }
  ]);
};