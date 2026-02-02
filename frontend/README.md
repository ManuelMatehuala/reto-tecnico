# Frontend - Sistema de Registro de Usuarios

Interfaz de usuario para creación de cuenta y verificación telefónica, desarrollada con Next.js, TypeScript y Tailwind CSS.

## Tecnologías Utilizadas

- **Next.js** 15.1.5
- **React** 19.0.0
- **TypeScript** 5.7.3
- **Tailwind CSS** 3.4.17
- **App Router** - Sistema de enrutamiento de Next.js

## Estructura del Proyecto
```
frontend/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Página de creación de cuenta
│   │   ├── verificacion/
│   │   │   └── page.tsx          # Página de verificación SMS
│   │   ├── layout.tsx            # Layout principal
│   │   └── globals.css           # Estilos globales
│   └── componentes/              # Componentes reutilizables
├── public/                       # Archivos estáticos
├── tailwind.config.js            # Configuración de Tailwind
├── tsconfig.json                 # Configuración de TypeScript
├── next.config.js                # Configuración de Next.js
└── package.json
```

## Características

### Página de Creación de Cuenta
- Formulario con validación de email y teléfono
- Botón deshabilitado hasta que los campos sean válidos
- Diseño responsivo adaptado a móviles

### Página de Verificación
- Entrada de código de 4 dígitos
- Temporizador de 59 segundos para reenvío
- Opción de reenviar código después del tiempo

## Validaciones Implementadas

### Email
- Formato válido de correo electrónico
- Utiliza expresión regular: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

### Teléfono
- Mínimo 10 dígitos
- Acepta espacios y guiones
- Validación sin caracteres especiales

## Requisitos Previos

- Node.js 18.x o superior
- npm o yarn

## Instalación

1. Clonar el repositorio e ir a la carpeta frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

## Ejecución en Desarrollo

Para ejecutar el proyecto en modo desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Paleta de Colores

El diseño utiliza los siguientes colores personalizados:

- **Azul Marino**: `#0A2540` - Header con logo "fyn"
- **Azul Cielo**: `#7DD3FC` - Íconos y elementos destacados
- **Verde Azulado**: `#0D4F5C` - Botones y elementos interactivos

## Rutas de la Aplicación

- `/` - Página principal (Creación de cuenta)
- `/verificacion` - Página de verificación de código SMS

## Flujo de Usuario

1. Usuario ingresa email y número de teléfono
2. El sistema valida el formato de los datos
3. Al hacer clic en "Crear cuenta", navega a `/verificacion`
4. Usuario ingresa código de 4 dígitos recibido por SMS
5. Temporizador muestra tiempo restante para reenvío
6. Después de 59 segundos, puede solicitar reenvío de código

## Autor

José Manuel Matehuala
