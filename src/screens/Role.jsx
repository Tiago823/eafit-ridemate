// 05 — Rol & datos vehículo
function RoleScreen({ onBack, onFinish, initial }) {
  const [role, setRole] = useState(initial?.role || 'pasajero');
  const [plate, setPlate] = useState(initial?.vehicle?.plate || '');
  const [cupos, setCupos] = useState(initial?.vehicle?.cupos || 4);
  const [model, setModel] = useState(initial?.vehicle?.model || '');
  const [color, setColor] = useState(initial?.vehicle?.color || '');
  const [err, setErr] = useState(null);

  const opts = [
    { v:'pasajero',  t:'Pasajero',  s:'Busco y reservo viajes' },
    { v:'conductor', t:'Conductor', s:'Ofrezco cupos en mi carro' },
    { v:'ambos',     t:'Ambos',     s:'Según el viaje' },
  ];

  const needsVehicle = role !== 'pasajero';
  const submit = () => {
    if (needsVehicle) {
      if (!plate.trim()) return setErr('Placa requerida');
      if (!model.trim()) return setErr('Modelo requerido');
      if (!color.trim()) return setErr('Color requerido');
    }
    setErr(null);
    onFinish({ role, vehicle: needsVehicle ? { plate, cupos: Number(cupos), model, color } : null });
  };

  return (
    <PhoneFrame>
      <div className="mi-screen">
      <DarkHeader title="Tu rol" onBack={onBack}/>
      <div className="px-5 pt-5 pb-6">
        <Stepper step={4} total={4}/>
        <div className="text-[14px] font-semibold text-ink-900 mt-4">¿Cómo usarás RideMate?</div>

        <div className="mt-3 space-y-3">
          {opts.map(o => {
            const active = role === o.v;
            return (
              <button key={o.v} onClick={()=>setRole(o.v)}
                className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 transition
                  ${active ? 'border-ink-800 bg-ink-800/5' : 'border-line bg-white'}`}>
                <div className="text-[15.5px] font-bold text-ink-900">{o.t}</div>
                <div className="text-[12.5px] text-mute mt-0.5">{o.s}</div>
              </button>
            );
          })}
        </div>

        {needsVehicle && (
          <div className="mt-6">
            <div className="text-[14px] font-semibold text-ink-900 mb-3">Datos del vehículo</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Placa"><TextInput value={plate} onChange={v=>setPlate(v.toUpperCase())} placeholder="ABC-123"/></Field>
              <Field label="Cupos">
                <Select value={String(cupos)} onChange={v=>setCupos(Number(v))}
                        options={[{value:'1',label:'1'},{value:'2',label:'2'},{value:'3',label:'3'},{value:'4',label:'4'},{value:'5',label:'5'}]}/>
              </Field>
              <Field label="Modelo / Año"><TextInput value={model} onChange={setModel} placeholder="Toyota 2020"/></Field>
              <Field label="Color"><TextInput value={color} onChange={setColor} placeholder="Blanco"/></Field>
            </div>
            {err && <div className="text-[12.5px] text-red-600 mt-2">{err}</div>}
          </div>
        )}

        <div className="mt-7">
          <PrimaryButton onClick={submit}>Finalizar registro ✓</PrimaryButton>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.RoleScreen = RoleScreen;
