// 01 — Inicio de sesión
function LoginScreen({ onAuth, onRegister }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState(null);
  const validEmail = /^[^\s@]+@eafit\.edu\.co$/i.test(email.trim());

  const submit = () => {
    if (!validEmail) { setErr('Usa tu correo @eafit.edu.co'); return; }
    if (pass.length < 4) { setErr('Contraseña mínima de 4 caracteres'); return; }
    onAuth({ email: email.trim() });
  };

  return (
    <PhoneFrame>
      <div className="mi-screen">
      <div className="px-6 pt-14 pb-10 flex flex-col min-h-[820px]">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-[88px] h-[88px] rounded-2xl bg-ink-800 flex items-center justify-center text-white mb-6">
            <IconUserCheck size={42} sw={1.7}/>
          </div>
          <div className="text-[26px] font-extrabold text-ink-900 tracking-tight">EAFIT RideMate</div>
          <div className="text-[14px] text-mute mt-1">Carpooling universitario verificado</div>

          <div className="w-full mt-9 space-y-4 text-left">
            <Field label="Correo institucional EAFIT">
              <TextInput value={email} onChange={setEmail} placeholder="nombre@eafit.edu.co" type="email"/>
            </Field>
            <Field label="Contraseña">
              <TextInput value={pass} onChange={setPass} placeholder="••••••••" type="password"/>
            </Field>
            {err && <div className="text-[12.5px] text-red-600 -mt-2">{err}</div>}
            <div className="text-right">
              <button className="text-[13px] text-mute font-medium hover:text-ink-800">¿Olvidaste tu contraseña?</button>
            </div>
          </div>

          <div className="w-full mt-6">
            <PrimaryButton onClick={submit}>Iniciar sesión</PrimaryButton>
          </div>
          <div className="text-[13px] text-mute mt-5">
            ¿No tienes cuenta? <button onClick={onRegister} className="text-ink-800 font-bold hover:underline">Regístrate</button>
          </div>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.LoginScreen = LoginScreen;
