/**
 * Tipos e interfaces para la API de Usuarios
 */

/**
 * Representa un usuario en el sistema
 */
export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  direccion: string;
  fechaCreacion: string;
  fechaActualizacion: string;
}

/**
 * Datos necesarios para crear un usuario
 */
export interface CrearUsuarioDTO {
  nombre: string;
  email: string;
  telefono?: string;
  direccion: string;
}

/**
 * Formato estándar de respuesta de la API
 */
export interface RespuestaAPI<T = any> {
  exito: boolean;
  mensaje: string;
  datos?: T;
  error?: string;
}