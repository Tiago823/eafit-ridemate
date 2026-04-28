// 08 — Detalle del viaje y confirmar
function RideDetailScreen({ rideId, onBack, onConfirmed, onNeedPayment }) {
  const { rides, user, bookRide } = useStore();
  const ride = rides.find(r=>r.id===rideId);
  const toast = useToast();
  const [pending, setPending] = useState(false);
  if (!ride) return null;

  const reserve = () => {
    if (!user.paymentCard) {
      toast?.('Agrega un método de pago para reservar', 'warn');
      onNeedPayment();
      return;
    }
    if (ride.taken >= ride.total) {
      toast?.('No hay cupos disponibles');
      return;
    }
    setPending(true);
    // Simulate payment processing
    setTimeout(()=>{
      const ok = Math.random() < 0.95; // 95% success
      if (!ok) {
        setPending(false);
        toast?.('Pago rechazado · viaje no reservado');
        return;
      }
      const success = bookRide(ride.id);
      setPending(false);
      if (success) {
        toast?.(`Pago aprobado · $${ride.price.toLocaleString('es-CO')}`);
        onConfirmed();
      } else {
        toast?.('No se pudo reservar');
      }
    }, 1100);
  };

  return (
    <PhoneFrame>
      <div className="mi-screen">
      <DarkHeader title="Detalle del viaje" onBack={onBack}/>
      <div className="px-5 pt-5 pb-6 space-y-5">
        {/* driver card */}
        <Card className="!p-5">
          <div className="flex items-start gap-4">
            <Avatar size={68}/>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div className="text-[18px] font-extrabold text-ink-900 leading-tight">{ride.driverName}</div>
                {ride.verified && <Badge tone="ver">Verificada</Badge>}
              </div>
              <div className="mt-1.5"><Stars value={ride.rating} size={16}/></div>
              <div className="text-[12.5px] text-mute mt-1">({ride.reviews} reseñas)</div>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-chip px-4 py-3 text-[13px] text-ink-900">
            <span className="font-semibold">Vehículo</span> · {ride.vehicle.model} {ride.vehicle.color}<br/>
            <span className="font-semibold">Placa</span> · {ride.vehicle.plate} · <span className="font-semibold">Cupos:</span> {ride.vehicle.cupos}
          </div>
        </Card>

        {/* details */}
        <div>
          <div className="text-[15px] font-bold text-ink-900 mb-2.5">Detalles del viaje</div>
          <div className="grid grid-cols-2 gap-y-2.5 text-[13.5px]">
            <div><span className="text-mute">Zona: </span><span className="font-semibold text-ink-900">{ride.zone}</span></div>
            <div><span className="text-mute">Hora: </span><span className="font-semibold text-ink-900">{ride.time}</span></div>
            <div><span className="text-mute">Punto: </span><span className="font-semibold text-ink-900">{ride.meeting}</span></div>
            <div><span className="text-mute">Cupos: </span><span className="font-semibold text-ink-900">{ride.total - ride.taken} libres</span></div>
          </div>
        </div>

        <div className="border-t border-line"></div>

        <div className="flex items-end justify-between">
          <div>
            <div className="text-[13px] text-mute">Total a pagar</div>
            <div className="text-[12.5px] text-mute mt-0.5">Tarjeta ••{user.paymentCard?.last4 || '4521'}</div>
          </div>
          <div className="text-[24px] font-extrabold text-ink-800">${ride.price.toLocaleString('es-CO')}</div>
        </div>

        <div>
          <PrimaryButton onClick={reserve} disabled={ride.taken>=ride.total} loading={pending}>
            {pending ? 'Procesando pago…' : `Reservar viaje — $${ride.price.toLocaleString('es-CO')}`}
          </PrimaryButton>
          <div className="text-center text-[12px] text-mute mt-2">Se debita al confirmar · sin pago, sin viaje</div>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.RideDetailScreen = RideDetailScreen;
