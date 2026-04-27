# Omega
# 🚀 Proyecto Web - Next.js + Tailwind CSS

Este proyecto fue desarrollado utilizando **Next.js** y **Tailwind CSS**, y está preparado para ser desplegado en un nuevo dominio gestionado desde GoDaddy.

---

# 📦 Repositorio del proyecto

Este repositorio contiene todo el código fuente necesario para ejecutar la aplicación en un entorno local o productivo.

---

# 📋 Requisitos del sistema

Antes de comenzar, asegúrate de contar con:

* Node.js >= 18
* npm o yarn
* Git

👉 https://nodejs.org/ 

Verificar versiones:

```bash
node -v
npm -v
```

---

# 📥 Instalación del proyecto

Clonar el repositorio:

```bash
git clone https://github.com/VILOPERACIONES/Omega.git
cd Omega
```

Instalar dependencias:

```bash
npm install
```

---



# 🧪 Ejecutar en desarrollo

```bash
npm run dev
```

Abrir en navegador:

http://localhost:3000

---

# 🏗️ Build de producción

```bash
npm run build
```



# 🌐 Despliegue con dominio en GoDaddy

El dominio será administrado desde GoDaddy, pero el despliegue depende del tipo de hosting elegido.

---

## ✅ Escenario recomendado (Node.js)

Usar plataformas modernas compatibles con Next.js:

* Vercel (recomendado)
* Railway
* Render

### Pasos:

1. Subir el repositorio a GitHub
2. Conectar el proyecto a la plataforma (ej. Vercel)
3. Configurar variables de entorno
4. Desplegar automáticamente

### 🔗 Conectar dominio de GoDaddy

En GoDaddy:

1. Ir a **DNS Management**
2. Agregar registros:

* Tipo: A
  Host: @
  Valor: (IP del servidor o proveedor)

* Tipo: CNAME
  Host: www
  Valor: cname.del.proveedor.com

> ⚠️ Estos valores dependen del proveedor (Vercel, Railway, etc.)

---

## ⚠️ Escenario alternativo (Hosting tradicional)

Si se usará hosting como Hostinger u otro sin Node.js:

### Generar versión estática:

```bash
npm run build
npm run export
```

Esto generará la carpeta `/out`

---

### 📤 Subir archivos:

1. Acceder al hosting (cPanel o FTP)
2. Subir contenido de `/out`
3. Colocar en `public_html`

---

### 🔗 Conectar dominio en GoDaddy

1. Ir a DNS
2. Configurar:

* Tipo: A
  Host: @
  Valor: IP del hosting

* Tipo: CNAME
  Host: www
  Valor: @

---

## ⚠️ Limitaciones del modo estático

* No hay SSR (Server-Side Rendering)
* No funcionan API Routes
* Algunas funciones dinámicas pueden no operar correctamente

---

# 📦 Scripts disponibles

```bash
npm run dev      # Desarrollo
npm run build    # Producción
npm start        # Ejecutar build
npm run export   # Exportar estático
```

---

# 🛠️ Tecnologías utilizadas

* Next.js
* React
* Tailwind CSS

---

# 📁 Estructura del proyecto

```
/app o /pages
/components
/public
/styles
```

---

# 🔐 Notas importantes

* Validar que el hosting soporte Node.js antes de desplegar

---

# 📞 Soporte

Para soporte técnico o configuración avanzada, contactar con ViloStudio.

---

# ✅ Estado del proyecto

✔ Listo para instalación
✔ Listo para despliegue
✔ Compatible con Node.js o versión estática


---

---

# Cargar la carpeta correo (1)

Dentro de la carpeta de correo esta el archivo send.php que es el que nos ayuda para la configuración del envio de correos
solo copia la carpeta dentro de los archivos /OUT que subiste en la carpeta `public_html` 

dentro del archivo `src/components/home/Contact/Contact.jsx` cambia 
el siguiente fragmento de codigo 

const res = await fetch('https://omegadesarrollos.mx/correo/send.php',
por la ruta de tu nuevo domingio ejemplo: const res = await fetch('https://agoinversiones.com.mx/correo/send.php',
Esto para que apunte correctamente a la carpeta correo para poder hacer envio de correo mediente el formulario de contacto.