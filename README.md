# 🛒 Plataforma E-Commerce

Una moderna aplicación Full-Stack de E-Commerce construida con **Spring Boot 3** y **React**.

## ✨ Características

| Características de Usuario | Características de Admin |
|----------------------------|--------------------------|
| 🔐 Autenticación JWT | 📊 Dashboard y Analíticas |
| 🛍️ Navegación y Búsqueda de Productos | 📦 Gestión de Productos |
| 🛒 Carrito de Compras | 📂 Gestión de Categorías |
| 📦 Seguimiento de Pedidos | 📋 Gestión de Pedidos |
| ⭐ Reseñas y Calificaciones | 👥 Gestión de Usuarios |

## 🛠️ Stack Tecnológico

| Backend | Frontend | Base de Datos |
|---------|----------|---------------|
| Java 21 | React 18 | MongoDB |
| Spring Boot 3.2 | Vite 5 | |
| Spring Security (JWT) | Tailwind CSS | |
| Spring Data MongoDB | Zustand | |

## 🚀 Inicio Rápido

### Prerequisitos
- Java 21, Node.js 18+, MongoDB

### Backend
```bash
cd backend
# Configurar variables de entorno en archivo .env
.\mvnw.cmd spring-boot:run
```
El servidor corre en `http://localhost:8080`

### Frontend
```bash
cd frontend
npm install
npm run dev
```
La aplicación corre en `http://localhost:5173`

## ⚙️ Variables de Entorno

**Backend** (`.env`)
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=tu-clave-secreta
```

**Frontend** (`.env`)
```env
VITE_API_URL=http://localhost:8080/api