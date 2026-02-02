interface PropiedadesBoton {
  children: React.ReactNode;
  onClick?: () => void;
  deshabilitado?: boolean;
}

export default function Boton({ 
  children, 
  onClick, 
  deshabilitado = false 
}: PropiedadesBoton) {
  return (
    <button
      onClick={onClick}
      disabled={deshabilitado}
      className={`w-full py-3 rounded-lg text-sm font-semibold text-white transition-all ${
        deshabilitado 
          ? 'bg-gray-300 cursor-not-allowed' 
          : 'bg-verde-azulado hover:bg-teal-800 active:scale-98'
      }`}
    >
      {children}
    </button>
  );
}