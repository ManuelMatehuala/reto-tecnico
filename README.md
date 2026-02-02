# Reto Técnico - Sistema de Gestión de Usuarios

Proyecto completo que incluye una API REST serverless y una interfaz de usuario para gestión de usuarios.

## Estructura del Proyecto
```
reto-tecnico/
├── backend/          # API REST con Serverless Framework
└── frontend/         # Interfaz de usuario con Next.js
```

## Backend

API REST para gestión de usuarios construida con:
- Serverless Framework
- AWS Lambda
- DynamoDB
- TypeScript

**[Ver documentación completa del backend →](./backend/README.md)**

### Endpoints en Producción

- **POST** `https://7j7quvyoh8.execute-api.us-east-1.amazonaws.com/dev/usuarios` - Crear usuario
- **GET** `https://7j7quvyoh8.execute-api.us-east-1.amazonaws.com/dev/usuarios` - Listar usuarios
- **GET** `https://7j7quvyoh8.execute-api.us-east-1.amazonaws.com/dev/usuarios/{id}` - Obtener usuario

## Frontend

Interfaz de usuario para registro y verificación construida con:
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

**[Ver documentación completa del frontend →](./frontend/README.md)**

## Instalación y Ejecución

### Backend
```bash
cd backend
npm install
npm run dev      # Ejecutar localmente
npm run deploy   # Desplegar a AWS
```

### Frontend
```bash
cd frontend
npm install
npm run dev      # Ejecutar en desarrollo
npm run build    # Compilar para producción
```

## Tecnologías Utilizadas

### Backend
- Node.js 18.x
- TypeScript 5.7.3
- Serverless Framework 3.39.0
- AWS SDK
- DynamoDB

### Frontend
- Next.js 15.1.5
- React 19.0.0
- TypeScript 5.7.3
- Tailwind CSS 3.4.17

## Autor

José Manuel Matehuala
