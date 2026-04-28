// 09 — Viaje activo & calificación
function ActiveRideScreen({ onBack, onTab, onFinishRated }) {
  const { activeBooking, advanceActive, setActiveBooking } = useStore();
  const [stars, setStars] = useState(5);
  const [review, setReview] = useState('');
  const toast = useToast();

  if (!activeBooking) {
    return (
      <PhoneFrame>
        <div className="mi-screen">
        <DarkHeader title="Mi viaje" onBack={onBack}/>
        <div className="px-5 pt-10 text-center">
          <div className="text-[15px] text-mute">No tienes viajes activos.</div>
          <div className="mt-6"><PrimaryButton onClick={onBack}>Buscar un viaje</PrimaryButton></div>
        </div>
        </div>
      </PhoneFrame>
    );
  }

  const steps = [
    { key:'confirmado', label:'Confirmado' },
    { key:'en_camino',  label:'En camino' },
    { key:'iniciado',   label:'Iniciado' },
    { key:'finalizado', label:'Finalizado' },
  ];
  const idx = steps.findIndex(s=>s.key===activeBooking.status);

  const next = () => {
    const order = ['confirmado','en_camino','iniciado','finalizado'];
    const i = order.indexOf(activeBooking.status);
    if (i < order.length-1) {
      advanceActive(order[i+1]);
      if (order[i+1] === 'finalizado') toast?.('Viaje finalizado · pago liberado al conductor');
    }
  };

  const sendRating = () => {
    toast?.(`Gracias por tu calificación · ${stars}★`);
    setActiveBooking(null);
    onFinishRated();
  };

  return (
    <PhoneFrame bottomNav={<BottomNav active="rides" onChange={onTab} items={PASS_NAV}/>}>
      <div className="mi-screen">
      <DarkHeader title="Mi viaje · Hoy 7:30 am" onBack={onBack}/>
      <div className="px-5 pt-5 pb-6">
        <div className="text-[15px] font-bold text-ink-900 mb-3">Estado del viaje</div>

        <div className="space-y-3">
          {steps.map((s,i)=>{
            const done = i < idx;
            const cur = i === idx;
            return (
              <div key={s.key} className={`flex items-center gap-3 ${cur?'mi-step-active':''}`}>
                <div className={`mi-step-dot w-7 h-7 rounded-full flex items-center justify-center
                  ${done ? 'bg-ok text-white' : cur ? 'bg-ink-800 text-white' : 'bg-chip text-mute'}`}>
                  {done ? <IconCheck size={16}/> : cur ? <IconArrowR size={14}/> : <span className="w-2 h-2 rounded-full bg-mute/40"/>}
                </div>
                <div className={`mi-step-label text-[14.5px] font-bold ${done?'text-ok':cur?'text-ink-900':'text-mute'}`}>{s.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl bg-white border border-line px-4 py-3">
          <div className="text-[12px] text-mute">Punto de encuentro</div>
          <div className="text-[15px] font-bold text-ink-900">{activeBooking.meeting}</div>
          <div className="text-[12.5px] text-mute mt-0.5">Conductora: {activeBooking.driverName}</div>
        </div>

        {activeBooking.status !== 'finalizado' && (
          <div className="mt-4">
            <PrimaryButton onClick={next}>
              {idx===0 && 'Marcar “En camino”'}
              {idx===1 && 'Marcar “Iniciado”'}
              {idx===2 && 'Marcar “Finalizado”'}
            </PrimaryButton>
          </div>
        )}

        {activeBooking.status === 'finalizado' && (
          <>
            <div className="text-[15px] font-bold text-ink-900 mt-6 mb-2">Calificar conductor</div>
            <Stars value={stars} size={32} interactive onChange={setStars}/>
            <textarea value={review} onChange={e=>setReview(e.target.value)}
              placeholder="Escribe una reseña…" rows={3}
              className="mt-3 w-full rounded-2xl bg-chip p-4 text-[14px] text-ink-900 placeholder:text-mute outline-none focus:ring-2 focus:ring-ink-800/30"/>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <PrimaryButton onClick={sendRating}>Enviar calificación</PrimaryButton>
              <GhostButton onClick={()=>{ setActiveBooking(null); onFinishRated(); }}>Reportar</GhostButton>
            </div>
          </>
        )}
      </div>
      </div>
    </PhoneFrame>
  );
}
window.ActiveRideScreen = ActiveRideScreen;
