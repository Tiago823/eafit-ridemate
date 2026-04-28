// 04 — Método de pago
function PaymentScreen({ onBack, onContinue, holderDefault='' }) {
  const [number, setNumber] = useState('');
  const [holder, setHolder] = useState(holderDefault);
  const [exp, setExp] = useState('');
  const [cvv, setCvv] = useState('');
  const [err, setErr] = useState(null);

  const fmtNumber = (v)=> v.replace(/\D/g,'').slice(0,16).replace(/(\d{4})(?=\d)/g,'$1 ');
  const fmtExp = (v)=> {
    const d = v.replace(/\D/g,'').slice(0,4);
    return d.length>2 ? d.slice(0,2)+'/'+d.slice(2) : d;
  };

  const last4 = number.replace(/\s/g,'').slice(-4) || '4521';
  const submit = () => {
    const n = number.replace(/\s/g,'');
    if (n.length < 13) return setErr('Número de tarjeta inválido');
    if (!holder.trim()) return setErr('Nombre del titular requerido');
    if (!/^\d{2}\/\d{2}$/.test(exp)) return setErr('Vencimiento MM/AA');
    if (cvv.length < 3) return setErr('CVV inválido');
    setErr(null);
    onContinue({ last4: n.slice(-4), holder: holder.trim(), exp });
  };

  return (
    <PhoneFrame>
      <div className="mi-screen">
      <DarkHeader title="Método de pago" onBack={onBack}/>
      <div className="px-5 pt-5 pb-6">
        <Stepper step={3} total={4}/>
        <div className="text-[12.5px] text-mute font-medium mt-2">Paso 3 de 4 · Obligatorio para reservar</div>

        <div className="mt-5 rounded-2xl bg-ink-800 text-white p-5 h-[150px] flex flex-col justify-between">
          <div className="text-[11.5px] tracking-[0.18em] font-bold text-white/70">EAFIT RIDEMATE</div>
          <div className="text-[18px] tracking-[0.2em] font-mono">
            <span className="opacity-70">•••• •••• ••••</span> <span className="font-bold ml-1">{last4}</span>
          </div>
          <div className="flex justify-between text-[11.5px] tracking-[0.18em] font-bold text-white/85">
            <span>{(holder||'NOMBRE TITULAR').toUpperCase()}</span>
            <span>{exp || '12/27'}</span>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <Field label="Número de tarjeta">
            <TextInput value={number} onChange={v=>setNumber(fmtNumber(v))} placeholder="0000 0000 0000 0000" type="text"/>
          </Field>
          <Field label="Nombre del titular">
            <TextInput value={holder} onChange={setHolder} placeholder="Como aparece en la tarjeta"/>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Vencimiento">
              <TextInput value={exp} onChange={v=>setExp(fmtExp(v))} placeholder="MM/AA"/>
            </Field>
            <Field label="CVV">
              <TextInput value={cvv} onChange={v=>setCvv(v.replace(/\D/g,'').slice(0,4))} placeholder="•••"/>
            </Field>
          </div>
          {err && <div className="text-[12.5px] text-red-600">{err}</div>}
        </div>

        <div className="mt-6">
          <PrimaryButton onClick={submit}>Agregar tarjeta →</PrimaryButton>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.PaymentScreen = PaymentScreen;
