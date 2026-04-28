// 07 — Ver rutas disponibles
function RoutesScreen({ zone, onBack, onOpenRide, onTab }) {
  const { rides } = useStore();
  const [sort, setSort] = useState('hora'); // hora | cupos | precio
  const [showAll, setShowAll] = useState(false);

  const list = useMemo(()=>{
    let l = rides.filter(r => r.zone === zone || r.meeting?.toLowerCase().includes(zone.toLowerCase()));
    if (l.length === 0) l = rides; // fallback
    l = [...l].sort((a,b) => {
      if (sort==='hora') return a.time.localeCompare(b.time);
      if (sort==='cupos') return (b.total-b.taken) - (a.total-a.taken);
      if (sort==='precio') return a.price - b.price;
      return 0;
    });
    return l;
  }, [rides, zone, sort]);

  const visible = showAll ? list : list.slice(0,2);
  const remaining = list.length - visible.length;

  return (
    <PhoneFrame bottomNav={<BottomNav active="rides" onChange={onTab} items={PASS_NAV}/>}>
      <div className="mi-screen">
      <DarkHeader title={`Viajes desde ${zone}`} onBack={onBack}/>
      <div className="px-5 pt-5 pb-6">
        <div className="flex gap-2">
          {[
            {k:'hora',label:'Hora'},
            {k:'cupos',label:'Cupos'},
            {k:'precio',label:'Precio'},
          ].map(o=> (
            <button key={o.k} onClick={()=>setSort(o.k)}
              className={`h-9 px-3.5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1
                ${sort===o.k?'bg-ink-800 text-white':'bg-chip text-ink-900'}`}>
              {o.label} <IconChev size={14}/>
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-4">
          {visible.map(r => (
            <Card key={r.id} className="!p-4">
              <div className="flex items-start gap-3">
                <Avatar size={56}/>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[15.5px] font-bold text-ink-900 leading-tight">{r.driverName}</div>
                      <div className="mt-0.5"><Stars value={r.rating} size={14}/></div>
                    </div>
                    <div className="text-right">
                      <div className="text-[16.5px] font-extrabold text-ink-800">${r.price.toLocaleString('es-CO')}</div>
                      <div className="text-[11px] text-mute font-medium">zona fija</div>
                    </div>
                  </div>
                  <div className="mt-2 text-[12.5px] text-mute flex items-center gap-1.5 flex-wrap">
                    <IconClock size={14}/> {r.time}
                    <span>·</span>
                    <IconPin size={14}/> {r.meeting}
                    <span>·</span>
                    <IconUsers size={14}/> {r.taken}/{r.total}
                  </div>
                </div>
              </div>
              <button onClick={()=>onOpenRide(r.id)}
                className="mt-3 w-full h-11 rounded-2xl border-2 border-ink-800 text-ink-800 font-bold text-[14px]">
                Ver detalles →
              </button>
            </Card>
          ))}

          {remaining > 0 && (
            <button onClick={()=>setShowAll(true)}
              className="w-full rounded-2xl border border-line bg-white text-mute text-[13px] font-semibold py-3.5">
              + {remaining} viajes más disponibles
            </button>
          )}
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.RoutesScreen = RoutesScreen;
