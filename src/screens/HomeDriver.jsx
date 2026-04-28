// 10 — Home conductor
const DRV_NAV = [
  { key:'home', label:'Inicio', icon: IconHome },
  { key:'rides', label:'Viajes', icon: IconCar },
  { key:'earnings', label:'Ganancias', icon: IconWallet },
  { key:'profile', label:'Perfil', icon: IconUser },
];

function HomeDriverScreen({ onSwitchRole, onCreate, onTab, onAcceptReq }) {
  const { user, myDriverRides, updateRide } = useStore();
  const myRide = myDriverRides[0];
  const requests = myRide?.requests || [];
  const toast = useToast();

  const decide = (rideId, reqId, accept) => {
    updateRide(rideId, r => ({
      ...r,
      requests: r.requests.filter(x=>x.id!==reqId),
      taken: accept ? Math.min(r.total, r.taken+1) : r.taken,
    }));
    toast?.(accept ? 'Solicitud aceptada' : 'Solicitud rechazada');
  };

  return (
    <PhoneFrame bottomNav={<BottomNav active="home" onChange={onTab} items={DRV_NAV}/>}>
      <div className="mi-screen">
      <DarkHeader greeting name={user.name}/>
      <div className="px-5 pt-5 pb-6">
        <div className="grid grid-cols-2 bg-chip rounded-2xl p-1">
          <button onClick={onSwitchRole} className="mi-btn h-11 rounded-xl text-mute text-[14.5px] font-bold">Pasajero</button>
          <button className="mi-btn h-11 rounded-xl bg-ink-800 text-white text-[14.5px] font-bold">Conductor</button>
        </div>

        <button onClick={onCreate}
          className="mi-btn mi-btn-primary mt-5 w-full h-14 rounded-2xl bg-ink-800 text-white font-bold text-[16px]">
          + Publicar nuevo viaje
        </button>

        <div className="mt-6">
          <div className="text-[15px] font-bold text-ink-900 mb-3">Mis viajes activos</div>
          {myDriverRides.length === 0 ? (
            <div className="rounded-2xl bg-chip text-mute text-[13px] py-5 text-center font-medium">
              Aún no tienes viajes publicados
            </div>
          ) : myDriverRides.map(r => (
            <Card key={r.id} className="!p-4 flex items-center justify-between">
              <div>
                <div className="text-[14.5px] font-bold text-ink-900">Hoy · {r.time} · {r.zone}</div>
                <div className="text-[12.5px] text-mute mt-0.5">{r.taken} pasajeros · {r.total - r.taken} cupo{r.total-r.taken!==1?'s':''} libre{r.total-r.taken!==1?'s':''}</div>
              </div>
              <Badge tone="ok">Activo</Badge>
            </Card>
          ))}
        </div>

        <div className="mt-6">
          <div className="text-[15px] font-bold text-ink-900 mb-3">Solicitudes pendientes</div>
          {requests.length === 0 ? (
            <div className="rounded-2xl bg-chip text-mute text-[13px] py-5 text-center font-medium">
              No tienes solicitudes pendientes
            </div>
          ) : requests.map(req => (
            <Card key={req.id} className="!p-3 flex items-center gap-3">
              <Avatar size={48}/>
              <div className="flex-1 min-w-0">
                <div className="text-[14.5px] font-bold text-ink-900 leading-tight">{req.name}</div>
                <div className="text-[12.5px] text-mute">{req.when}</div>
              </div>
              <button onClick={()=>decide(myRide.id, req.id, true)}
                className="mi-btn mi-btn-primary w-12 h-11 rounded-xl bg-ink-800 text-white flex items-center justify-center"><IconCheck size={18}/></button>
              <button onClick={()=>decide(myRide.id, req.id, false)}
                className="mi-btn mi-btn-ghost w-12 h-11 rounded-xl bg-white border-2 border-ink-800 text-ink-800 flex items-center justify-center"><IconX size={18}/></button>
            </Card>
          ))}
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.HomeDriverScreen = HomeDriverScreen;
window.DRV_NAV = DRV_NAV;
