/**
 * Utilidades para validar datos de entrada
 */
export class Validacion {
  /**
   * Valida el formato de un email
   */
  static esEmailValido(email: string): boolean {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
  }

  /**
   * Valida el formato de un teléfono (opcional)
   */
  static esTelefonoValido(telefono?: string): boolean {
    if (!telefono) return true;
    
    const regexTelefono = /^[\d\s\-\(\)\+]+$/;
    return regexTelefono.test(telefono) && telefono.length >= 10;
  }

  /**
   * Valida los datos para crear un usuario
   * Retorna un objeto con el resultado y los errores encontrados
   */
  static validarCrearUsuario(datos: unknown): { valido: boolean; errores: string[] } {
    const errores: string[] = [];

    if (!datos || typeof datos !== 'object') {
      errores.push('Los datos deben ser un objeto válido');
      return { valido: false, errores };
    }

    const datosObj = datos as Record<string, unknown>;

    // Validar nombre
    if (!datosObj.nombre || typeof datosObj.nombre !== 'string' || datosObj.nombre.trim().length === 0) {
      errores.push('El nombre es obligatorio y debe ser un texto válido');
    } else if (datosObj.nombre.length < 2) {
      errores.push('El nombre debe tener al menos 2 caracteres');
    } else if (datosObj.nombre.length > 100) {
      errores.push('El nombre no puede exceder 100 caracteres');
    }

    // Validar email
    if (!datosObj.email || typeof datosObj.email !== 'string') {
      errores.push('El email es obligatorio');
    } else if (!this.esEmailValido(datosObj.email)) {
      errores.push('El formato del email no es válido');
    }

    // Validar teléfono (opcional)
    if (datosObj.telefono !== undefined) {
      if (typeof datosObj.telefono !== 'string') {
        errores.push('El teléfono debe ser un texto válido');
      } else if (!this.esTelefonoValido(datosObj.telefono)) {
        errores.push('El formato del teléfono no es válido');
      }
    }

    // Validar dirección
    if (!datosObj.direccion || typeof datosObj.direccion !== 'string' || datosObj.direccion.trim().length === 0) {
      errores.push('La dirección es obligatoria y debe ser un texto válido');
    } else if (datosObj.direccion.length > 200) {
      errores.push('La dirección no puede exceder 200 caracteres');
    }

    return {
      valido: errores.length === 0,
      errores,
    };
  }
}