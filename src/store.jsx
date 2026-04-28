// Shared state store. Single context, mutable ride list shared between roles.

const StoreCtx = React.createContext(null);

const SEED_RIDES = [
  {
    id: 'r1', driverId: 'd-maria', driverName: 'María García', rating: 5, reviews: 24, verified: true,
    vehicle: { model: 'Toyota Corolla', color: 'Blanco', plate: 'ABC-123', cupos: 4 },
    zone: 'Poblado', destination: 'EAFIT · Bloque 38',
    time: '7:30 am', meeting: 'Parque El Poblado',
    price: 8000, taken: 3, total: 4,
    status: 'open', /* open | iniciado | finalizado */
    requests: [], passengers: [],
  },
  {
    id: 'r2', driverId: 'd-carlos', driverName: 'Carlos López', rating: 4, reviews: 12, verified: true,
    vehicle: { model: 'Mazda 3', color: 'Gris', plate: 'XYZ-987', cupos: 3 },
    zone: 'Mall Santafé', destination: 'EAFIT · Bloque 38',
    time: '8:00 am', meeting: 'Mall Santafé',
    price: 8000, taken: 1, total: 3,
    status: 'open', requests: [], passengers: [],
  },
  {
    id: 'r3', driverId: 'd-ana', driverName: 'Ana Restrepo', rating: 5, reviews: 31, verified: true,
    vehicle: { model: 'Renault Logan', color: 'Negro', plate: 'KLM-456', cupos: 4 },
    zone: 'Envigado', destination: 'EAFIT · Bloque 38',
    time: '7:15 am', meeting: 'Parque Envigado',
    price: 8000, taken: 2, total: 4,
    status: 'open', requests: [], passengers: [],
  },
  {
    id: 'r4', driverId: 'd-juan', driverName: 'Juan Pérez', rating: 4, reviews: 8, verified: true,
    vehicle: { model: 'Chevrolet Spark', color: 'Rojo', plate: 'DEF-789', cupos: 3 },
    zone: 'Laureles', destination: 'EAFIT · Bloque 38',
    time: '7:45 am', meeting: '2do Parque de Laureles',
    price: 8000, taken: 1, total: 3,
    status: 'open', requests: [], passengers: [],
  },
  {
    id: 'r5', driverId: 'd-sofia', driverName: 'Sofía Mejía', rating: 5, reviews: 19, verified: true,
    vehicle: { model: 'Kia Picanto', color: 'Blanco', plate: 'GHJ-321', cupos: 3 },
    zone: 'Sabaneta', destination: 'EAFIT · Bloque 38',
    time: '6:50 am', meeting: 'Parque de Sabaneta',
    price: 8000, taken: 2, total: 3,
    status: 'open', requests: [], passengers: [],
  },
  {
    id: 'r6', driverId: 'd-luis', driverName: 'Luis Ramírez', rating: 4, reviews: 15, verified: true,
    vehicle: { model: 'Hyundai i10', color: 'Azul', plate: 'TRY-555', cupos: 4 },
    zone: 'Loma Los Bernal', destination: 'EAFIT · Bloque 38',
    time: '7:00 am', meeting: 'Parque del Bernal',
    price: 8000, taken: 1, total: 4,
    status: 'open', requests: [], passengers: [],
  },
];

function StoreProvider({ children }) {
  // user
  const [user, setUser] = useState({
    name: 'Santiago',
    email: '',
    cedula: '',
    phone: '',
    role: null,            // 'pasajero' | 'conductor' | 'ambos'
    vehicle: null,         // {plate, cupos, model, color}
    paymentCard: null,     // {last4, holder, exp}
    verified: false,
    authed: false,
  });

  // shared ride list
  const [rides, setRides] = useState(SEED_RIDES);

  // wallet (driver-side balance)
  const [wallet, setWallet] = useState({
    balance: 45000,
    history: [
      { id:'p1', from:'Poblado',   amount: 24000, when:'Hoy · 7:30 am · 3 pas.', status:'recibido' },
      { id:'p2', from:'Envigado',  amount: 16000, when:'Ayer · 7:30 am · 2 pas.', status:'recibido' },
      { id:'p3', from:'Laureles',  amount: 16000, when:'Mañana · 8:00 am · 2 cupos', status:'pendiente' },
    ],
  });

  // currently active passenger booking (for screen 09)
  const [activeBooking, setActiveBooking] = useState(null); // { rideId, status, driverName, meeting, time }

  /* ---------- ride helpers ---------- */
  const updateRide = (id, patch) =>
    setRides(rs => rs.map(r => r.id===id ? { ...r, ...(typeof patch==='function'?patch(r):patch) } : r));

  const bookRide = (rideId) => {
    const ride = rides.find(r=>r.id===rideId);
    if (!ride) return false;
    if (ride.taken >= ride.total) return false;
    if (!user.paymentCard) return false; // payment required

    // Atomically attach passenger + bump count
    updateRide(rideId, r => ({
      ...r,
      taken: r.taken + 1,
      passengers: [...r.passengers, {
        id: 'pax-'+Date.now(),
        name: user.name, email: user.email,
        paid: ride.price, status:'confirmado'
      }],
    }));

    setActiveBooking({
      rideId,
      driverName: ride.driverName,
      meeting: ride.meeting,
      time: ride.time,
      status: 'confirmado', // confirmado -> en_camino -> iniciado -> finalizado
      paid: ride.price,
    });

    // Driver wallet: pending row, only released when ride is "finalizado"
    setWallet(w => ({
      ...w,
      history: [
        { id:'p-'+rideId+'-'+Date.now(),
          from: ride.zone, amount: ride.price,
          when:`Hoy · ${ride.time} · ${user.name}`,
          status:'pendiente', rideId },
        ...w.history,
      ],
    }));
    return true;
  };

  const advanceActive = (next) => {
    setActiveBooking(b => b ? ({ ...b, status: next }) : b);
    if (next === 'finalizado' && activeBooking) {
      // Driver receives payment NOW
      setWallet(w => {
        let added = 0;
        const history = w.history.map(h => {
          if (h.rideId === activeBooking.rideId && h.status === 'pendiente') {
            added += h.amount;
            return { ...h, status: 'recibido' };
          }
          return h;
        });
        return { ...w, balance: w.balance + added, history };
      });
    }
  };

  const withdraw = () => {
    setWallet(w => w.balance >= 20000 ? { ...w, balance: 0,
      history: [{ id:'w-'+Date.now(), from:'Retiro a banco', amount: -w.balance, when:'Ahora', status:'recibido' }, ...w.history]
    } : w);
  };

  const publishRide = (data) => {
    const id = 'rN-'+Date.now();
    setRides(rs => [{
      id, driverId:'me', driverName: user.name || 'Tú',
      rating: 5, reviews: 0, verified: user.verified || true,
      vehicle: user.vehicle || { model:'—', color:'—', plate:'—', cupos: data.cupos },
      zone: data.zone, destination: data.destination,
      time: data.time, meeting: data.meeting,
      price: data.price, taken: 0, total: data.cupos,
      status:'open', requests:[
        { id:'req-'+id, name:'Andrés Mejía', when:'Mañana 7:30 am' },
      ], passengers:[],
    }, ...rs]);
    return id;
  };

  /* derived */
  const myDriverRides = rides.filter(r => r.driverId === 'me');

  const value = {
    user, setUser,
    rides, setRides, updateRide, bookRide, publishRide,
    wallet, withdraw,
    activeBooking, setActiveBooking, advanceActive,
    myDriverRides,
  };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

const useStore = ()=> React.useContext(StoreCtx);

window.StoreProvider = StoreProvider;
window.useStore = useStore;
