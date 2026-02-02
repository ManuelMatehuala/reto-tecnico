interface PropiedadesInput {
  etiqueta: string;
  placeholder: string;
  valor: string;
  onChange: (valor: string) => void;
  tipo?: string;
}

export default function Input({ 
  etiqueta, 
  placeholder, 
  valor, 
  onChange, 
  tipo = 'text' 
}: PropiedadesInput) {
  return (
    <div>
      <label className="block text-sm text-gray-500 mb-2">
        {etiqueta}
      </label>
      <input
        type={tipo}
        placeholder={placeholder}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-verde-azulado focus:border-transparent"
      />
    </div>
  );
}