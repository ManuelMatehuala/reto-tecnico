/**
 * Modelo de Usuario
 * Maneja las operaciones CRUD sobre usuarios
 */

import { DynamoDB } from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';
import { Usuario, CrearUsuarioDTO } from '../tipos';

const TABLA_USUARIOS = process.env.TABLA_USUARIOS!;
const ES_OFFLINE = process.env.IS_OFFLINE === 'true';
const ARCHIVO_DATOS = join(process.cwd(), 'usuarios-local.json');

const dynamoDB = new DynamoDB.DocumentClient();

/**
 * Lee los usuarios del archivo local (solo para desarrollo)
 */
function leerUsuariosLocal(): Usuario[] {
  if (!existsSync(ARCHIVO_DATOS)) {
    return [];
  }
  try {
    const contenido = readFileSync(ARCHIVO_DATOS, 'utf-8');
    return JSON.parse(contenido);
  } catch (error) {
    return [];
  }
}

/**
 * Guarda los usuarios en el archivo local (solo para desarrollo)
 */
function guardarUsuariosLocal(usuarios: Usuario[]): void {
  writeFileSync(ARCHIVO_DATOS, JSON.stringify(usuarios, null, 2), 'utf-8');
}

export class ModeloUsuario {
  /**
   * Crea un nuevo usuario
   * Genera automáticamente el ID y las fechas
   */
  static async crear(datosUsuario: CrearUsuarioDTO): Promise<Usuario> {
    const ahora = new Date().toISOString();
    
    const nuevoUsuario: Usuario = {
      id: uuidv4(),
      nombre: datosUsuario.nombre.trim(),
      email: datosUsuario.email.toLowerCase().trim(),
      telefono: datosUsuario.telefono?.trim(),
      direccion: datosUsuario.direccion.trim(),
      fechaCreacion: ahora,
      fechaActualizacion: ahora,
    };

    if (ES_OFFLINE) {
      const usuarios = leerUsuariosLocal();
      usuarios.push(nuevoUsuario);
      guardarUsuariosLocal(usuarios);
    } else {
      const parametros = {
        TableName: TABLA_USUARIOS,
        Item: nuevoUsuario,
      };
      await dynamoDB.put(parametros).promise();
    }
    
    return nuevoUsuario;
  }

  /**
   * Obtiene todos los usuarios
   */
  static async listar(): Promise<Usuario[]> {
    if (ES_OFFLINE) {
      return leerUsuariosLocal();
    }

    const parametros = {
      TableName: TABLA_USUARIOS,
    };

    const resultado = await dynamoDB.scan(parametros).promise();
    return (resultado.Items as Usuario[]) || [];
  }

  /**
   * Obtiene un usuario por su ID
   * Retorna null si no existe
   */
  static async obtenerPorId(id: string): Promise<Usuario | null> {
    if (ES_OFFLINE) {
      const usuarios = leerUsuariosLocal();
      return usuarios.find(u => u.id === id) || null;
    }

    const parametros = {
      TableName: TABLA_USUARIOS,
      Key: { id },
    };

    const resultado = await dynamoDB.get(parametros).promise();
    return (resultado.Item as Usuario) || null;
  }
}