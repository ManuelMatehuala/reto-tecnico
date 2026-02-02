'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CrearCuenta() {
  const enrutador = useRouter();
  const [email, setEmail] = useState('');
  const [codigoPais, setCodigoPais] = useState('+52');
  const [telefono, setTelefono] = useState('');

  const obtenerBandera = (codigo: string) => {
    const banderas: Record<string, string> = {
      '+52': '🇲🇽',
      '+1': '🇺🇸',
      '+49': '🇩🇪',
    };
    return banderas[codigo] || '';
  };

  const esEmailValido = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const esTelefonoValido = (telefono: string) => {
    return telefono.replace(/\s/g, '').length >= 10;
  };

  const formularioValido = email && esEmailValido(email) && telefono && esTelefonoValido(telefono);

  const manejarEnvio = () => {
    if (formularioValido) {
      enrutador.push('/verificacion');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto">
      <div className="bg-azul-marino py-4 text-center">
        <h2 className="text-white text-3xl font-bold tracking-wide">fyn</h2>
      </div>

      <div className="flex-1 px-6 py-8">
        <h3 className="text-xl font-bold mb-1 text-gray-900">Crea tu cuenta</h3>
        <p className="text-sm text-gray-500 mb-8">
          Da el primer paso hacia tu libertad financiera
        </p>

        <div className="space-y-5">
          <div>
            <label className="block text-sm text-gray-500 mb-2">
              Correo electrónico*
            </label>
            <input
              type="email"
              placeholder=""
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-verde-azulado focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-2">
              Número celular*
            </label>
            <div className="flex gap-2">
              <div className="w-28">
                <div className="flex items-center gap-2 px-3 py-3 border border-gray-300 rounded-lg bg-white">
                  <span className="text-xl">{obtenerBandera(codigoPais)}</span>
                  <select
                    value={codigoPais}
                    onChange={(e) => setCodigoPais(e.target.value)}
                    className="text-sm outline-none bg-transparent flex-1 appearance-none font-medium"
                  >
                    <option value="+52">+52</option>
                    <option value="+1">+1</option>
                    <option value="+49">+49</option>
                  </select>
                </div>
              </div>
              <input
                type="tel"
                placeholder="00 0000 0000"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className="flex-1 px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-verde-azulado focus:border-transparent"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={manejarEnvio}
              disabled={!formularioValido}
              className={`w-full py-3 rounded-lg text-sm font-semibold text-white transition-all ${
                !formularioValido
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-verde-azulado hover:bg-teal-800'
              }`}
            >
              Crear cuenta
            </button>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-600 mb-2">
            ¿Ya tienes una cuenta?
          </p>
          <button className="text-sm text-verde-azulado font-semibold">
            Iniciar sesión
          </button>
        </div>
      </div>
    </div>
  );
}