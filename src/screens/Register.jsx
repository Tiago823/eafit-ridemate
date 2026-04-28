// 02 — Registro básico
function RegisterScreen({ onBack, onContinue, initial }) {
  const [name, setName] = useState(initial?.name || '');
  const [email, setEmail] = useState(initial?.email || '');
  const [cedula, setCedula] = useState(initial?.cedula || '');
  const [phone, setPhone] = useState(initial?.phone || '');
  const [err, setErr] = useState(null);
  const validEmail = /^[^\s@]+@eafit\.edu\.co$/i.test(email.trim());

  const submit = () => {
    if (!name.trim()) return setErr('Ingresa tu nombre completo');
    if (!validEmail) return setErr('Correo debe ser @eafit.edu.co');
    if (cedula.replace(/\D/g,'').length < 6) return setErr('Cédula inválida');
    if (phone.replace(/\D/g,'').length < 10) return setErr('Celular inválido');
    setErr(null);
    onContinue({ name, email: email.trim(), cedula, phone });
  };

  return (
    <PhoneFrame>
      <div className="mi-screen">
      <DarkHeader title="Crear cuenta" onBack={onBack}/>
      <div className="px-5 pt-5 pb-6">
        <div className="text-[12.5px] text-mute font-medium">Paso 1 de 4 · Información personal</div>
        <div className="mt-2"><Stepper step={1} total={4}/></div>

        <div className="mt-5 flex items-center gap-3">
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-mute/60 flex items-center justify-center text-mute">
            <IconPlus size={22}/>
          </div>
          <div>
            <div className="text-[14.5px] font-bold text-ink-900">Foto de perfil</div>
            <div className="text-[12.5px] text-mute">Obligatoria</div>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <Field label="Nombre completo">
            <TextInput value={name} onChange={setName} placeholder="Tu nombre"/>
          </Field>
          <Field label="Correo institucional EAFIT">
            <TextInput value={email} onChange={setEmail} placeholder="nombre@eafit.edu.co" type="email"/>
          </Field>
          <Field label="Cédula">
            <TextInput value={cedula} onChange={setCedula} placeholder="Número de cédula"/>
          </Field>
          <Field label="Celular">
            <TextInput value={phone} onChange={setPhone} placeholder="+57 300 000 0000"/>
          </Field>
          {err && <div className="text-[12.5px] text-red-600">{err}</div>}
        </div>

        <div className="mt-6">
          <PrimaryButton onClick={submit}>Continuar →</PrimaryButton>
        </div>
      </div>
      </div>
    </PhoneFrame>
  );
}
window.RegisterScreen = RegisterScreen;
