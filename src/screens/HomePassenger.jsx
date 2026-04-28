// 06 — Home pasajero
const PASS_NAV = [
  { key:'home', label:'Inicio', icon: IconHome },
  { key:'rides', label:'Viajes', icon: IconCar },
  { key:'history', label:'Historial', icon: IconHistory },
  { key:'profile', label:'Perfil', icon: IconUser },
];

function HomePassengerScreen({ onSwitchRole, onPickZone, onTab }) {
  const { user, activeBooking } = useStore();
  const [zone, setZone] = useState('Poblado');
  const [tripType, setTripType] = useState('programado');
  const zones = ['Poblado','Envigado','Laureles','Sabaneta','Loma Los Bernal','Estadio','Rionegro'];

  return (
    <PhoneFrame bottomNav={<BottomNav active="home" onChange={onTab} items={PASS_NAV}/>}>
      <div className="mi-screen">
      <DarkHeader greeting name={user.name}/>
      <div className="px-5 pt-5 pb-6">
        {/* Role toggle */}
        <div className="grid grid-cols-2 bg-chip rounded-2xl p-1">
          <button className="mi-btn h-11 rounded-xl bg-ink-800 text-white text-[14.5px] font-bold">Pasajero</button>
          <button onClick={onSwitchRole} className="mi-btn h-11 rounded-xl text-mute text-[14.5px] font-bold">Conductor</button>
        </div>

        {/* Search */}
        <div className="mt-5 h-12 rounded-2xl bg-chip flex items-center gap-2 px-4">
          <IconSearch size={18} className="text-mute"/>
          <input value={zone} onChange={e=>setZone(e.target.value)}
            className="flex-1 bg-transparent outline-none text-[14.5px] text-ink-900 placeholder:text-mute"
            placeholder="¿Desde qué zona viajas?"/>
        </div>

        <div className="mt-5">
          <div className="text-[14.5px] font-bold text-ink-900 mb-3">Zonas disponibles</div>
          <div className="flex flex-wrap gap-2">
            {zones.map(z => (
              <Chip key={z} active={z===zone} onClick={()=>setZone(z)}>{z}</Chip>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="text-[14.5px] font-bold text-ink-900 mb-3">Tipo de viaje</div>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={()=>setTripType('programado')}
              className={`mi-card p-4 rounded-2xl border-2 text-left ${tripType==='programado'?'border-ink-800 bg-ink-800/5':'border-line bg-white'}`}>
              <div className="text-[18px]"><IconCal size={22} className="text-ink-800"/></div>
              <div className="text-[15px] font-bold text-ink-900 mt-1.5">Programado</div>
              <div className="text-[11.5px] text-mute">Rutinas diarias</div>
            </button>
            <button onClick={()=>setTripType('inmediato')}
              className={`mi-card p-4 rounded-2xl border-2 text-left ${tripType==='inmediato'?'border-ink-800 bg-ink-800/5':'border-line bg-white'}`}>
              <div className="text-[18px]"><IconBolt size={22} className="text-ink-800"/></div>
              <div className="text-[15px] font-bold text-ink-900 mt-1.5">Inmediato</div>
              <div className="text-[11.5px] text-mute">Salgo ahora</div>
            </button>
          </div>
        </div>

        {/* CTA + active ride banner */}
        <div className="mt-6 space-y-3">
          <PrimaryButton onClick={()=>onPickZone(zone)}>Ver rutas desde {zone}</PrimaryButton>
          {activeBooking && (
            <button onClick={()=>onTab('rides')}
              className="w-full text-left rounded-2xl bg-okSoft text-ok px-4 py-3 font-semibold text-[13.5px] flex items-center justify-between">
              <span>Tu viaje de hoy · {activeBooking.time}</span>
              <IconArrowR size={16}/>
            </button>
          )}
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.HomePassengerScreen = HomePassengerScreen;
window.PASS_NAV = PASS_NAV;
