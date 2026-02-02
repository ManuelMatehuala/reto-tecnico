'use client';

import { useState, useEffect } from 'react';

export default function Verificacion() {
  const [codigo, setCodigo] = useState(['', '', '', '']);
  const [temporizador, setTemporizador] = useState(59);
  const [puedeReenviar, setPuedeReenviar] = useState(false);

  useEffect(() => {
    if (temporizador > 0) {
      const intervalo = setInterval(() => {
        setTemporizador((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(intervalo);
    } else {
      setPuedeReenviar(true);
    }
  }, [temporizador]);

  const manejarCambioCodigo = (indice: number, valor: string) => {
    if (valor.length <= 1 && /^\d*$/.test(valor)) {
      const nuevoCodigo = [...codigo];
      nuevoCodigo[indice] = valor;
      setCodigo(nuevoCodigo);

      if (valor && indice < 3) {
        const siguienteInput = document.getElementById(`codigo-${indice + 1}`) as HTMLInputElement;
        siguienteInput?.focus();
      }
    }
  };

  const manejarReenvio = () => {
    setTemporizador(59);
    setPuedeReenviar(false);
    setCodigo(['', '', '', '']);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto">
      <div className="bg-azul-marino py-4 text-center">
        <h2 className="text-white text-3xl font-bold tracking-wide">fyn</h2>
      </div>

      <div className="flex-1 px-6 py-8 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-azul-cielo rounded-full mb-5">
            <svg
              className="w-10 h-10 text-white transform rotate-45"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">
            Verifica tu número<br />de teléfono
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            Te hemos enviado un código por SMS
          </p>
          <p className="text-base font-bold text-gray-900 flex items-center justify-center gap-2">
            55 1234 1234
            <button className="text-verde-azulado">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </p>
        </div>

        <div className="mb-8">
          <div className="flex justify-center gap-3 mb-8">
            {codigo.map((digito, indice) => (
              <input
                key={indice}
                id={`codigo-${indice}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digito}
                onChange={(e) => manejarCambioCodigo(indice, e.target.value)}
                className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-xl focus:outline-none focus:border-verde-azulado focus:ring-2 focus:ring-verde-azulado"
              />
            ))}
          </div>

          <div className="min-h-[40px]">
            {!puedeReenviar ? (
              <div className="text-sm text-gray-500">
                Reenviar código en{' '}
                <span className="font-bold text-verde-azulado">
                  00:{temporizador.toString().padStart(2, '0')} s
                </span>
              </div>
            ) : (
              <button
                onClick={manejarReenvio}
                className="text-sm text-gray-600"
              >
                ¿No te llegó el código?{' '}
                <span className="text-verde-azulado font-bold block mt-1">Reenviar código</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}