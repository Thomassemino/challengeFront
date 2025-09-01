# 🎨 Frontend - Notes Challenge

Este es el **frontend** de la aplicación de notas, desarrollado con **React + Vite + TypeScript + shadcn/ui**.  
Se encarga de la interfaz de usuario, autenticación, creación/edición de notas, categorización y filtrado.

---

## 🚀 Tecnologías principales
- **React 18** + **Vite** (framework y bundler)
- **TypeScript**
- **shadcn/ui** (sistema de componentes)  
- **TailwindCSS** (estilos utilitarios)
- **TanStack React Query** (manejo de datos y caché)
- **React Router DOM** (enrutamiento)
- **Framer Motion** (animaciones)
- **Lucide React** (iconos)

---

## 📦 Requisitos previos
- **Node.js** (v20+)
- **npm** (v9+)

---

## ⚙️ Variables de entorno

El proyecto utiliza las siguientes variables de entorno:

- `VITE_API_URL`: URL del backend de la API

Crear un archivo `.env` basado en `.env.example`:
```bash
cp .env.example .env
```

Contenido del archivo `.env`:
```env
VITE_API_URL=http://localhost:3000
```

---

## 🔧 Instalación y desarrollo

1. **Clonar el repositorio y entrar en la carpeta frontend:**
   ```bash
   cd frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```

4. **Levantar en modo desarrollo:**
   ```bash
   npm run dev
   ```

La aplicación estará disponible en: 👉 **http://localhost:5173**

---

## 🛠️ Scripts disponibles

```bash
# Levantar en modo desarrollo
npm run dev

# Compilar para producción  
npm run build

# Vista previa del build de producción
npm run preview

# Ejecutar linter
npm run lint
```

---

## 🚀 Deploy en Vercel

### Configuración automática

1. **Conecta tu repositorio** a Vercel
2. **Configura las siguientes opciones:**
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

3. **Variables de entorno en Vercel:**
   - `VITE_API_URL`: URL de tu API backend en producción

### Configuración manual

El proyecto incluye `vercel.json` para manejar el enrutamiento de React Router:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

Esto asegura que todas las rutas sean manejadas por React Router en producción.

---

## 📌 Funcionalidades principales

- ✅ Login con usuario/contraseña
- ✅ Listado de notas activas y archivadas  
- ✅ Creación, edición y eliminación de notas
- ✅ Archivado y desarchivado de notas
- ✅ Categorías con filtros y colores personalizables
- ✅ Buscador de notas por título y contenido
- ✅ Interfaz responsive (móvil y desktop)
- ✅ Animaciones fluidas con Framer Motion
- ✅ Manejo de estado con TanStack React Query