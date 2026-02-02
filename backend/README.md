# API de Gestión de Usuarios

API REST para la gestión de usuarios construida con Serverless Framework, AWS Lambda, API Gateway y DynamoDB.

## Tecnologías Utilizadas

- **Node.js** 18.x
- **TypeScript** 5.7.3
- **Serverless Framework** 3.39.0
- **AWS Lambda** - Funciones serverless
- **Amazon DynamoDB** - Base de datos NoSQL
- **Amazon API Gateway** - Endpoints HTTP
- **AWS SDK** - Integración con servicios AWS

## Estructura del Proyecto
```
backend/
├── src/
│   ├── funciones/
│   │   └── usuarios.ts          # Handlers de las funciones Lambda
│   ├── modelos/
│   │   └── Usuario.ts           # Modelo de datos y lógica de acceso
│   ├── tipos/
│   │   └── index.ts             # Interfaces y tipos TypeScript
│   └── utilidades/
│       └── validacion.ts        # Validaciones de datos
├── package.json
├── serverless.yml               # Configuración de Serverless Framework
└── tsconfig.json                # Configuración de TypeScript
```

## Requisitos Previos

- Node.js 18.x o superior
- npm o yarn
- Cuenta de AWS con credenciales configuradas
- AWS CLI instalado y configurado

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd backend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar credenciales de AWS:
```bash
aws configure
```

## Ejecución Local

Para ejecutar la API en modo desarrollo local:
```bash
npm run dev
```

La API estará disponible en `http://localhost:3000`

**Nota:** En modo local, los datos se almacenan en un archivo `usuarios-local.json` en lugar de DynamoDB.

## Despliegue a AWS

Para desplegar la API a AWS:
```bash
npm run deploy
```

Este comando:
- Compila el código TypeScript
- Crea la tabla de DynamoDB
- Despliega las funciones Lambda
- Configura API Gateway
- Retorna las URLs públicas de los endpoints

Para eliminar todos los recursos de AWS:
```bash
npm run remove
```

## Endpoints de la API

### Base URL (Producción)
```
https://7j7quvyoh8.execute-api.us-east-1.amazonaws.com/dev
```

### 1. Crear Usuario

**POST** `/usuarios`

Crea un nuevo usuario en el sistema.

**Request Body:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "telefono": "5551234567",
  "direccion": "Calle Principal 123"
}
```

**Response (201 Created):**
```json
{
  "exito": true,
  "mensaje": "Usuario creado exitosamente",
  "datos": {
    "id": "a3f2b1c4-5d6e-7f8g-9h0i-1j2k3l4m5n6o",
    "nombre": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "telefono": "5551234567",
    "direccion": "Calle Principal 123",
    "fechaCreacion": "2026-02-01T20:30:00.000Z",
    "fechaActualizacion": "2026-02-01T20:30:00.000Z"
  }
}
```

### 2. Listar Usuarios

**GET** `/usuarios`

Obtiene la lista completa de usuarios.

**Response (200 OK):**
```json
{
  "exito": true,
  "mensaje": "Se encontraron 2 usuario(s)",
  "datos": [
    {
      "id": "a3f2b1c4-5d6e-7f8g-9h0i-1j2k3l4m5n6o",
      "nombre": "Juan Pérez",
      "email": "juan@ejemplo.com",
      "telefono": "5551234567",
      "direccion": "Calle Principal 123",
      "fechaCreacion": "2026-02-01T20:30:00.000Z",
      "fechaActualizacion": "2026-02-01T20:30:00.000Z"
    }
  ]
}
```

### 3. Obtener Usuario por ID

**GET** `/usuarios/{id}`

Obtiene un usuario específico por su ID.

**Response (200 OK):**
```json
{
  "exito": true,
  "mensaje": "Usuario encontrado",
  "datos": {
    "id": "a3f2b1c4-5d6e-7f8g-9h0i-1j2k3l4m5n6o",
    "nombre": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "telefono": "5551234567",
    "direccion": "Calle Principal 123",
    "fechaCreacion": "2026-02-01T20:30:00.000Z",
    "fechaActualizacion": "2026-02-01T20:30:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "exito": false,
  "mensaje": "No se encontró un usuario con el ID: {id}"
}
```

## Validaciones

La API valida automáticamente los datos de entrada:

- **nombre**: Obligatorio, entre 2 y 100 caracteres
- **email**: Obligatorio, formato válido de email
- **telefono**: Opcional, mínimo 10 caracteres si se proporciona
- **direccion**: Obligatoria, máximo 200 caracteres

Ejemplo de respuesta con errores de validación (400 Bad Request):
```json
{
  "exito": false,
  "mensaje": "Datos de entrada inválidos",
  "error": "El nombre es obligatorio y debe ser un texto válido, El formato del email no es válido"
}
```

## Scripts Disponibles

- `npm run dev` - Ejecuta la API localmente con serverless-offline
- `npm run deploy` - Despliega la API a AWS

## Variables de Entorno

La aplicación utiliza las siguientes variables de entorno (configuradas automáticamente por Serverless Framework):

- `TABLA_USUARIOS` - Nombre de la tabla DynamoDB
- `IS_OFFLINE` - Indica si está en modo desarrollo local


## Autor

José Manuel Matehuala
