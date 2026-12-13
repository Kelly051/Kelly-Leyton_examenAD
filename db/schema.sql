-- Archivo de referencia de la tabla paises en la base pedidosr.
-- OBSERVACIÓN: Esta tabla se crea sola cuando arranca el backend con las migraciones de Knex
-- (ver backend/migrations/20260101000000_create_paises.js), no hace falta correrlo a mano.

CREATE DATABASE IF NOT EXISTS pedidosr;
USE pedidosr;

CREATE TABLE IF NOT EXISTS paises (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, -- id autoincremental de cada pais
  nombre VARCHAR(100) NOT NULL,               -- nombre del pais
  codigo_iso VARCHAR(3) NOT NULL UNIQUE,      -- codigo corto de 3 letras (ej. ECU), no se repite
  capital VARCHAR(100) NOT NULL,              -- capital del pais
  continente VARCHAR(50) NOT NULL,            -- continente al que pertenece
  moneda VARCHAR(50) NOT NULL,                -- moneda oficial
  idioma VARCHAR(60) NOT NULL,                -- idioma principal
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);