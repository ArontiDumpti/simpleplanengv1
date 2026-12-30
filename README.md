# Equus Planea — Sesiones de Inglés Secundaria (CNEB Perú)

Aplicación web para profesores del área de **Inglés (Nivel Secundaria — Ciclo VI y Ciclo VII)** alineada al Currículo Nacional de Educación Básica (MINEDU Perú), con vista previa en vivo, encabezado editable y exportación directa a **Microsoft Word (`.docx`)** incluyendo rúbrica AD/A/B/C.

---

## Cómo correrlo en local y publicarlo con Tailscale Funnel (Gratis, sin abrir puertos)

Con **Tailscale Funnel** puedes correr la aplicación en tu propia PC y compartir un enlace **HTTPS público** (por ejemplo `https://tu-pc.tailxxxx.ts.net`) para que los profesores entren desde cualquier navegador sin instalar nada.

### Requisitos previos

1. Tener el código descargado en tu PC.
2. Instalar **Tailscale** desde [tailscale.com/download](https://tailscale.com/download) e iniciar sesión en tu cuenta.
3. Tener instalado **Node.js 20+** *(para la Opción 1)* o **Docker Desktop** *(para la Opción 2, recomendada si la PC quedará encendida)*.

---

### Paso 1: Habilitar HTTPS y Funnel en tu cuenta de Tailscale (solo la primera vez)

1. Entra al panel de Tailscale: [https://login.tailscale.com/admin/dns](https://login.tailscale.com/admin/dns)
2. Activa **MagicDNS**.
3. En la misma página, baja hasta **HTTPS Certificates** y haz clic en **Enable HTTPS**.
4. *(Si es la primera vez que usas Funnel)* Al ejecutar el comando del Paso 3, Tailscale te mostrará un enlace en la terminal para autorizar Funnel en tu cuenta con un clic.

---

### Paso 2: Levantar la aplicación en local

Elige **una** de las dos opciones:

#### Opción 1 — Directo con Node.js (más rápido para probar)

Abre una terminal dentro de la carpeta del proyecto y ejecuta:

```bash
npm install
npm run build
npm run preview
```

La app quedará corriendo en `http://127.0.0.1:3000`.

> Déjala abierta en esa terminal y abre una **segunda terminal** para el Paso 3.

#### Opción 2 — Con Docker Compose (recomendado para uso diario)

Abre una terminal dentro de la carpeta del proyecto y ejecuta:

```bash
docker compose up -d --build
```

La app quedará corriendo en segundo plano en `http://127.0.0.1:8080` y se reiniciará sola si reinicias la PC.

---

### Paso 3: Publicar tu app con Tailscale Funnel

Ejecuta el comando según el puerto de la opción que elegiste en el Paso 2:

- **Si usaste Node.js (puerto `3000`):**
  ```bash
  tailscale funnel --bg 3000
  ```

- **Si usaste Docker Compose (puerto `8080`):**
  ```bash
  tailscale funnel --bg 8080
  ```

> El parámetro `--bg` mantiene el túnel activo en segundo plano incluso si cierras la terminal.

Al ejecutarlo, Tailscale te imprimirá tu enlace HTTPS público, parecido a:

```text
Available on the internet:
https://nombre-de-tu-pc.tailxxxx.ts.net/
|-- proxy http://127.0.0.1:8080
```

Comparte ese enlace `https://...ts.net` con los profesores: podrán entrar desde Chrome o Edge en su laptop o celular, llenar sus planeaciones y descargar sus archivos Word (`.docx`) al instante.

---

### Comandos útiles de Tailscale Funnel

- **Ver el enlace activo y estado del túnel:**
  ```bash
  tailscale funnel status
  ```
- **Apagar el acceso público (dejar de compartir):**
  ```bash
  tailscale funnel reset
  ```
- **Detener el contenedor de Docker (si usaste Opción 2):**
  ```bash
  docker compose down
  ```

---

### Notas importantes

- **PC encendida:** mientras los profesores usen el enlace de Tailscale Funnel, tu PC debe mantenerse encendida y conectada a internet (desactiva la suspensión automática en la configuración de energía si la usarás como servidor).
- **Guardado local:** las sesiones guardadas en *"Mis Planes"* se almacenan en el navegador de cada docente (`localStorage`), y los archivos Word se descargan directamente a su equipo.
- **Alternativa en la nube (Vercel):** este mismo repositorio incluye `vercel.json` y se puede desplegar gratis en Vercel sin variables de entorno (`npm run build`, carpeta `dist`).
