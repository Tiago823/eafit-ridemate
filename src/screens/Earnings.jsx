// 12 — Ganancias y billetera
function EarningsScreen({ onTab }) {
  const { wallet, withdraw } = useStore();
  const toast = useToast();
  const canWithdraw = wallet.balance >= 20000;
  const animatedBalance = useCountUp(wallet.balance, 800);

  const handle = () => {
    if (!canWithdraw) return toast?.('Mínimo de retiro $20.000');
    const amt = wallet.balance;
    withdraw();
    toast?.(`Retiro de $${amt.toLocaleString('es-CO')} en proceso`);
  };

  return (
    <PhoneFrame bottomNav={<BottomNav active="earnings" onChange={onTab} items={DRV_NAV}/>}>
      <div className="mi-screen">
      <DarkHeader title="Mis Ganancias"/>
      <div className="px-5 pt-5 pb-6">
        <div className="rounded-2xl bg-ink-800 text-white p-5 text-center">
          <div className="text-[12.5px] text-white/70 font-medium">Saldo disponible</div>
          <div className="text-[40px] font-extrabold mt-1 tracking-tight tabular-nums">${animatedBalance.toLocaleString('es-CO')}</div>
          <div className="text-[12px] text-white/70 mt-1">Mínimo retiro $20.000</div>
        </div>

        <button onClick={handle}
          className={`mi-btn mi-btn-ghost mt-4 w-full h-14 rounded-2xl border-2 font-bold text-[15px] flex items-center justify-center gap-2
            ${canWithdraw ? 'border-ink-800 text-ink-800 bg-white' : 'border-line text-mute bg-white cursor-not-allowed'}`}>
          <IconArrowUp size={18}/> Retirar a mi banco
        </button>

        <div className="mt-6">
          <div className="text-[15px] font-bold text-ink-900 mb-3">Historial de pagos</div>
          <div className="space-y-3.5">
            {wallet.history.map(h => {
              const positive = h.amount > 0;
              const tone = h.status === 'recibido' ? 'ok' : 'pend';
              return (
                <div key={h.id} className={`flex items-start justify-between ${h.status==='pendiente' ? 'mi-pulse' : ''}`}>
                  <div>
                    <div className="text-[14.5px] font-bold text-ink-900">{h.from} {positive && '→ EAFIT'}</div>
                    <div className="text-[12.5px] text-mute mt-0.5">{h.when}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-[14.5px] font-extrabold tabular-nums ${positive ? (h.status==='recibido'?'text-ok':'text-ink-900') : 'text-mute'}`}>
                      {positive ? `+$${h.amount.toLocaleString('es-CO')}` : `-$${(-h.amount).toLocaleString('es-CO')}`}
                    </div>
                    <div className="mt-1"><Badge tone={tone}>{h.status==='recibido'?'Recibido':'Pendiente'}</Badge></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.EarningsScreen = EarningsScreen;
