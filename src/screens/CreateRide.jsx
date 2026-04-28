// 11 — Crear viaje (conductor)
function CreateRideScreen({ onBack, onPublished }) {
  const { publishRide } = useStore();
  const toast = useToast();
  const [zone, setZone] = useState('');
  const [destination] = useState('EAFIT · Bloque 38');
  const [time, setTime] = useState('07:30 am');
  const [meeting, setMeeting] = useState('');
  const [cupos, setCupos] = useState(3);

  const zoneOptions = [
    {value:'Poblado',label:'Poblado'},
    {value:'Envigado',label:'Envigado'},
    {value:'Laureles',label:'Laureles'},
    {value:'Sabaneta',label:'Sabaneta'},
    {value:'Loma Los Bernal',label:'Loma Los Bernal'},
    {value:'Estadio',label:'Estadio'},
    {value:'Rionegro',label:'Rionegro'},
  ];
  const timeOptions = ['06:30 am','07:00 am','07:30 am','08:00 am','08:30 am','17:00 pm','18:00 pm']
    .map(v=>({value:v,label:v}));

  // automatic fare per zone
  const TARIFF = { 'Poblado':8000,'Envigado':8000,'Laureles':9000,'Sabaneta':9000,'Loma Los Bernal':8000,'Estadio':9000,'Rionegro':14000 };
  const price = TARIFF[zone] || 8000;

  const submit = () => {
    if (!zone) return toast?.('Selecciona la zona de salida');
    if (!meeting.trim()) return toast?.('Ingresa el punto de encuentro');
    publishRide({ zone, destination, time, meeting, cupos, price });
    toast?.('Viaje publicado');
    onPublished();
  };

  return (
    <PhoneFrame>
      <div className="mi-screen">
      <DarkHeader title="Publicar viaje" onBack={onBack}/>
      <div className="px-5 pt-5 pb-6 space-y-4">
        <Field label="Zona de salida">
          <Select value={zone} onChange={setZone} options={zoneOptions} placeholder="Seleccionar zona"/>
        </Field>
        <Field label="Destino">
          <TextInput value={destination} readOnly/>
        </Field>
        <Field label="Hora de salida">
          <Select value={time} onChange={setTime} options={timeOptions}/>
        </Field>
        <Field label="Punto de encuentro">
          <TextInput value={meeting} onChange={setMeeting} placeholder="Ej. Parque El Poblado"/>
        </Field>

        <Field label="Cupos disponibles">
          <div className="flex items-center gap-3">
            <button onClick={()=>setCupos(c=>Math.max(1,c-1))}
              className="w-12 h-12 rounded-2xl border-2 border-ink-800 text-ink-800 flex items-center justify-center"><IconMinus size={18}/></button>
            <div className="text-[24px] font-extrabold text-ink-900 w-8 text-center">{cupos}</div>
            <button onClick={()=>setCupos(c=>Math.min(5,c+1))}
              className="w-12 h-12 rounded-2xl border-2 border-ink-800 text-ink-800 flex items-center justify-center"><IconPlus size={18}/></button>
          </div>
        </Field>

        <div className="rounded-2xl border-2 border-ink-800/30 px-4 py-3 flex items-center justify-between">
          <div>
            <div className="text-[13.5px] font-bold text-ink-900">Tarifa automática</div>
            <div className="text-[11.5px] text-mute">Calculada por zona</div>
          </div>
          <div className="text-[22px] font-extrabold text-ink-800">${price.toLocaleString('es-CO')}</div>
        </div>

        <div className="pt-2">
          <PrimaryButton onClick={submit}>Publicar viaje</PrimaryButton>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.CreateRideScreen = CreateRideScreen;
