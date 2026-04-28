// App: navigation router — mobile-only, centered 420px container.
const { useState: useS, useEffect: useE } = React;

const SCREENS = [
  ['login','01 Login'],
  ['register','02 Registro'],
  ['verify','03 Verificación'],
  ['payment','04 Pago'],
  ['role','05 Rol & vehículo'],
  ['homePassenger','06 Home pasajero'],
  ['routes','07 Rutas'],
  ['rideDetail','08 Detalle'],
  ['activeRide','09 Viaje activo'],
  ['homeDriver','10 Home conductor'],
  ['createRide','11 Crear viaje'],
  ['earnings','12 Ganancias'],
];

function App() {
  const { user, setUser, activeBooking } = useStore();
  const [route, setRoute] = useS('login');
  const [zoneFilter, setZoneFilter] = useS('Poblado');
  const [openRideId, setOpenRideId] = useS(null);
  const [jumperOpen, setJumperOpen] = useS(false);

  const go = (screen) => setRoute(screen);

  // Listen for demo jump events
  useE(() => {
    const f = (e) => {
      const target = e.detail;
      // Pre-seed user state so jumped screens render with valid context
      if (['homePassenger','routes','rideDetail','activeRide','homeDriver','createRide','earnings'].includes(target)) {
        setUser(u => ({
          ...u,
          name: u.name || 'Santiago',
          email: u.email || 'santiago@eafit.edu.co',
          authed: true, verified: true,
          paymentCard: u.paymentCard || { last4:'4521', holder:'Santiago Mejía', exp:'12/27' },
          role: u.role || (['homeDriver','createRide','earnings'].includes(target) ? 'conductor' : 'pasajero'),
          vehicle: u.vehicle || { plate:'ABC-123', cupos:4, model:'Toyota 2020', color:'Blanco' },
        }));
      }
      if (target === 'rideDetail') setOpenRideId(id => id || 'r1');
      go(target);
      setJumperOpen(false);
    };
    window.addEventListener('jump', f);
    return () => window.removeEventListener('jump', f);
  }, [setUser]);

  const onAuth = ({ email }) => { setUser(u => ({ ...u, email, authed: true, verified: true })); go('homePassenger'); };
  const onRegister = () => go('register');
  const onRegContinue = (data) => { setUser(u=>({...u, ...data})); go('verify'); };
  const onVerified = () => { setUser(u=>({...u, verified:true})); go('payment'); };
  const onPaid = (card) => { setUser(u=>({...u, paymentCard: card})); go('role'); };
  const onRoleDone = ({ role, vehicle }) => {
    setUser(u=>({...u, role, vehicle, authed:true}));
    go(role === 'conductor' ? 'homeDriver' : 'homePassenger');
  };

  const onPassengerTab = (t) => {
    if (t==='rides') return activeBooking ? go('activeRide') : go('routes');
    if (t==='home') go('homePassenger');
  };
  const onDriverTab = (t) => {
    if (t==='earnings') return go('earnings');
    go('homeDriver');
  };

  let screen;
  switch (route) {
    case 'login': screen = <LoginScreen onAuth={onAuth} onRegister={onRegister}/>; break;
    case 'register': screen = <RegisterScreen onBack={()=>go('login')} onContinue={onRegContinue} initial={user}/>; break;
    case 'verify': screen = <VerifyScreen onBack={()=>go('register')} onContinue={onVerified}/>; break;
    case 'payment': screen = <PaymentScreen onBack={()=>go('verify')} onContinue={onPaid} holderDefault={user.name}/>; break;
    case 'role': screen = <RoleScreen onBack={()=>go('payment')} onFinish={onRoleDone} initial={user}/>; break;
    case 'homePassenger': screen = <HomePassengerScreen
        onSwitchRole={()=>go('homeDriver')}
        onPickZone={(z)=>{ setZoneFilter(z); go('routes'); }}
        onTab={onPassengerTab}/>; break;
    case 'routes': screen = <RoutesScreen zone={zoneFilter}
        onBack={()=>go('homePassenger')}
        onOpenRide={(id)=>{ setOpenRideId(id); go('rideDetail'); }}
        onTab={onPassengerTab}/>; break;
    case 'rideDetail': screen = <RideDetailScreen rideId={openRideId}
        onBack={()=>go('routes')}
        onConfirmed={()=>go('activeRide')}
        onNeedPayment={()=>go('payment')}/>; break;
    case 'activeRide': screen = <ActiveRideScreen
        onBack={()=>go('homePassenger')}
        onTab={onPassengerTab}
        onFinishRated={()=>go('homePassenger')}/>; break;
    case 'homeDriver': screen = <HomeDriverScreen
        onSwitchRole={()=>go('homePassenger')}
        onCreate={()=>go('createRide')}
        onTab={onDriverTab}/>; break;
    case 'createRide': screen = <CreateRideScreen onBack={()=>go('homeDriver')} onPublished={()=>go('homeDriver')}/>; break;
    case 'earnings': screen = <EarningsScreen onTab={onDriverTab}/>; break;
    default: screen = <div className="p-10 text-center">Pantalla no encontrada</div>;
  }

  return (
    <>
      <div key={route}>{screen}</div>
      <DemoJumper open={jumperOpen} setOpen={setJumperOpen} current={route}/>
    </>
  );
}

function DemoJumper({ open, setOpen, current }) {
  const jump = (s) => window.dispatchEvent(new CustomEvent('jump', { detail: s }));
  return (
    <div className="fixed right-4 bottom-4 z-50">
      {open && (
        <div className="mb-2 bg-white rounded-2xl border border-line shadow-lg p-2 w-56 max-h-[70vh] overflow-auto">
          {SCREENS.map(([k,l])=>(
            <button key={k} onClick={()=>jump(k)}
              className={`block w-full text-left px-3 py-2 text-[12.5px] rounded-lg font-medium
                ${current===k?'bg-ink-800 text-white':'text-ink-900 hover:bg-chip'}`}>
              {l}
            </button>
          ))}
        </div>
      )}
      <button onClick={()=>setOpen(o=>!o)}
        className="h-10 px-4 rounded-full bg-ink-800 text-white text-[12.5px] font-bold shadow-md">
        {open ? 'Cerrar' : 'Saltar a pantalla'}
      </button>
    </div>
  );
}

function Root() {
  return (
    <StoreProvider>
      <ToastHost>
        <div className="min-h-screen w-full flex justify-center py-6 px-3 bg-[#EDEEF2]">
          <div className="w-full" style={{ maxWidth: 420 }}>
            <App/>
          </div>
        </div>
      </ToastHost>
    </StoreProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root/>);
