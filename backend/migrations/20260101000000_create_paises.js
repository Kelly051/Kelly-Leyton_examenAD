exports.up = async function (knex) {
  const exists = await knex.schema.hasTable('paises');
  if (!exists) {
    return knex.schema.createTable('paises', (table) => {
      table.increments('id').primary();
      table.string('nombre', 100).notNullable();
      table.string('codigo_iso', 3).notNullable().unique();
      table.string('capital', 100).notNullable();
      table.string('continente', 50).notNullable();
      table.string('moneda', 50).notNullable();
      table.string('idioma', 60).notNullable();
      table.timestamps(true, true);
    });
  }
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists('paises');
};