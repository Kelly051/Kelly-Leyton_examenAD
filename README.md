# SISTEMAS Y GESTIÓN DE DATA - APLICACIONES DISTRIBUIDAS
# EXAMEN PRÁCTICO (Docker + Asterisk) - KELLY LEYTON

Aplicación distribuida de catálogo de países (**VuelaYa · Agencia de Viajes**) junto con central telefónica Asterisk en contenedores Docker.

## Qué contiene el proyecto
- `compose.yaml`: Archivo principal para levantar los 3 contenedores (`db`, `backend` y `asterisk`) en la red `red_distribuidos`.
- `backend/`: API REST en Node.js (Express, Knex, Joi y MySQL2) con migraciones y seed de 10 países.
- `db/`: Script SQL de referencia de la tabla `paises` (la creación real la hace Knex al iniciar).
- `asterisk/`: Configuración PJSIP (extensiones `1001` y `2001`), dialplan, rango RTP `10000-10020` y ajustes de NAT.
- `frontend/`: Vista web que se ejecuta directamente en mi máquina real.

## Cómo levantar el proyecto desde cero
1. Clonar este repositorio y abrir la carpeta en VS Code.
2. Copiar `.env.example` y renombrarlo a `.env`. En `.env`, actualizar `HOST_IP` con la IP local Wi-Fi de la máquina (se consulta con `ipconfig` en Windows).
3. Levantar los contenedores con:

```bash
docker compose up --build -d
```

4. Comprobar que `examen-db`, `examen-backend` y `examen-asterisk` estén en estado `healthy`:

```bash
docker compose ps
```

5. Abrir `frontend/index.html` en el navegador con la extensión **Go Live** de VS Code en `[http://127.0.0.1:5500/frontend/index.html].

## Configuración de los softphones
- **PC (MicroSIP - Extensión 1001):**
  - Servidor SIP y Dominio: la IP local del host (`HOST_IP`, ej. `192.168.100.6`)
  - Usuario: `1001`
  - Contraseña: la definida en `EXT_1001_PASSWORD`
  - Transporte: `UDP`

- **Celular (Zoiper / Linphone - Extensión 2001):**
  - Conectado al mismo Wi-Fi de la PC
  - Servidor / Host: la misma IP local del host (`HOST_IP`)
  - Usuario: `2001`
  - Contraseña: la definida en `EXT_2001_PASSWORD`
  - Transporte: `UDP`

## Comandos que usé para pruebas
- Ver los endpoints registrados en Asterisk:

```bash
docker compose exec asterisk asterisk -rx "pjsip show endpoints"
```

- Ver llamada activa en curso:

```bash
docker compose exec asterisk asterisk -rx "core show channels"
```

- Probar fallo parcial de MySQL y recuperación:

```bash
docker compose stop db
docker compose start db
```

- Probar persistencia de datos al bajar y subir contenedores:

```bash
docker compose down
docker compose up -d
```