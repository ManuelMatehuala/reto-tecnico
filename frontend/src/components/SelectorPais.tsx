'use client';

interface PropiedadesSelectorPais {
  valor: string;
  onChange: (valor: string) => void;
}

export default function SelectorPais({ valor, onChange }: PropiedadesSelectorPais) {
  const obtenerBandera = (codigo: string) => {
    const banderas: Record<string, string> = {
      '+52': '🇲🇽',
      '+1': '🇺🇸',
      '+49': '🇩🇪',
    };
    return banderas[codigo] || '';
  };

  return (
    <div className="flex items-center gap-2 px-3 py-3 border border-gray-300 rounded-lg bg-white">
      <span className="text-xl">{obtenerBandera(valor)}</span>
      <select
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm outline-none bg-transparent flex-1 appearance-none font-medium"
      >
        <option value="+52">+52</option>
        <option value="+1">+1</option>
        <option value="+49">+49</option>
      </select>
    </div>
  );
}