// 03 — Verificación de identidad (código 6 dígitos)
function VerifyScreen({ onBack, onContinue }) {
  const [code, setCode] = useState(['4','2','7','','','']);
  const refs = useRef([]);
  const setAt = (i, v) => {
    if (!/^\d?$/.test(v)) return;
    setCode(c => { const n = [...c]; n[i]=v; return n; });
    if (v && refs.current[i+1]) refs.current[i+1].focus();
  };
  const back = (i, e) => {
    if (e.key === 'Backspace' && !code[i] && refs.current[i-1]) refs.current[i-1].focus();
  };
  const filled = code.every(d=>d.length===1);

  return (
    <PhoneFrame>
      <div className="mi-screen">
      <DarkHeader title="Verificación" onBack={onBack}/>
      <div className="px-5 pt-5 pb-6">
        <Stepper step={2} total={4}/>

        <div className="mt-10 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-chip flex items-center justify-center text-ink-800">
            <IconMail size={32}/>
          </div>
          <div className="text-[20px] font-bold text-ink-900 mt-5">Revisa tu correo EAFIT</div>
          <div className="text-[13.5px] text-mute mt-1">Código de 6 dígitos</div>

          <div className="flex gap-2.5 mt-6">
            {code.map((d,i)=>(
              <input key={i} ref={el=>refs.current[i]=el}
                value={d} onChange={e=>setAt(i,e.target.value)} onKeyDown={e=>back(i,e)}
                inputMode="numeric" maxLength={1}
                className={`mi-otp w-12 h-14 rounded-xl border-2 text-center text-[22px] font-bold text-ink-900 outline-none
                  ${d?'border-ink-800 bg-white':'border-line bg-white'}
                  focus:border-ink-800`}/>
            ))}
          </div>

          <div className="text-[13px] text-mute mt-5">
            ¿No llegó? <button className="text-ink-800 font-bold hover:underline">Reenviar código</button>
          </div>
        </div>

        <div className="mt-8">
          <PrimaryButton onClick={()=>filled && onContinue()} disabled={!filled}>Verificar cuenta</PrimaryButton>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.VerifyScreen = VerifyScreen;
