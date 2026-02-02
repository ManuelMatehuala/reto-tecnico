/**
 * Handlers de las funciones Lambda para gestión de usuarios
 */

import { APIGatewayProxyHandler, APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { ModeloUsuario } from '../modelos/Usuario';
import { Validacion } from '../utilidades/validacion';
import { RespuestaAPI, CrearUsuarioDTO } from '../tipos';

/**
 * Crea una respuesta HTTP estandarizada
 */
const crearRespuesta = (
  codigoEstado: number,
  cuerpo: RespuestaAPI
): APIGatewayProxyResult => {
  return {
    statusCode: codigoEstado,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': true,
    },
    body: JSON.stringify(cuerpo),
  };
};

/**
 * Registra un nuevo usuario
 * POST /usuarios
 */
export const registrarUsuario: APIGatewayProxyHandler = async (
  evento: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    if (!evento.body) {
      return crearRespuesta(400, {
        exito: false,
        mensaje: 'El cuerpo de la petición no puede estar vacío',
      });
    }

    let datosUsuario: CrearUsuarioDTO;
    try {
      datosUsuario = JSON.parse(evento.body);
    } catch (error) {
      return crearRespuesta(400, {
        exito: false,
        mensaje: 'El formato JSON es inválido',
      });
    }

    const validacion = Validacion.validarCrearUsuario(datosUsuario);
    
    if (!validacion.valido) {
      return crearRespuesta(400, {
        exito: false,
        mensaje: 'Datos de entrada inválidos',
        error: validacion.errores.join(', '),
      });
    }

    const nuevoUsuario = await ModeloUsuario.crear(datosUsuario);

    return crearRespuesta(201, {
      exito: true,
      mensaje: 'Usuario creado exitosamente',
      datos: nuevoUsuario,
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    
    return crearRespuesta(500, {
      exito: false,
      mensaje: 'Error interno del servidor',
      error: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};

/**
 * Lista todos los usuarios
 * GET /usuarios
 */
export const listarUsuarios: APIGatewayProxyHandler = async (): Promise<APIGatewayProxyResult> => {
  try {
    const usuarios = await ModeloUsuario.listar();

    return crearRespuesta(200, {
      exito: true,
      mensaje: `Se encontraron ${usuarios.length} usuario(s)`,
      datos: usuarios,
    });
  } catch (error) {
    console.error('Error al listar usuarios:', error);
    
    return crearRespuesta(500, {
      exito: false,
      mensaje: 'Error interno del servidor',
      error: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};

/**
 * Obtiene un usuario específico por ID
 * GET /usuarios/{id}
 */
export const obtenerUsuario: APIGatewayProxyHandler = async (
  evento: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const id = evento.pathParameters?.id;

    if (!id) {
      return crearRespuesta(400, {
        exito: false,
        mensaje: 'El ID del usuario es requerido',
      });
    }

    const usuario = await ModeloUsuario.obtenerPorId(id);

    if (!usuario) {
      return crearRespuesta(404, {
        exito: false,
        mensaje: `No se encontró un usuario con el ID: ${id}`,
      });
    }

    return crearRespuesta(200, {
      exito: true,
      mensaje: 'Usuario encontrado',
      datos: usuario,
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    
    return crearRespuesta(500, {
      exito: false,
      mensaje: 'Error interno del servidor',
      error: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};