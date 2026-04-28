// Shared UI primitives
const { useState, useEffect, useRef, useCallback, useMemo, createContext, useContext } = React;

/* ----------- Hooks ----------- */
// Smooth count-up animation for numeric values (e.g. wallet balance).
function useCountUp(target, duration = 700) {
  const [val, setVal] = useState(target);
  const fromRef = useRef(target);
  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return;
    let raf, start;
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setVal(Math.round(from + (target - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}
window.useCountUp = useCountUp;

/* ----------- Phone frame ----------- */
// Native-app feel: fixed-height frame, status bar pinned to top, scroll inside,
// children render in the scroll area; bottom nav (if any) is rendered ABSOLUTELY
// inside the frame so it stays sticky like a real mobile app.
function PhoneFrame({ children, statusBar=true, bottomNav=null }) {
  return (
    <div className="mx-auto" style={{ maxWidth: 420 }}>
      <div className="relative bg-white rounded-[36px] overflow-hidden border border-line shadow-sm" style={{ height: 820 }}>
        {/* Status bar (sticky, always on top) */}
        {statusBar && (
          <div className="absolute top-0 left-0 right-0 h-11 px-6 flex items-center justify-between text-[14px] font-semibold z-30 text-white pointer-events-none">
            <span className="drop-shadow">9:41</span>
            <div className="flex items-center gap-1.5 opacity-90">
              <IconDots size={18}/>
              <IconBattery />
            </div>
          </div>
        )}
        {/* Scrollable content. Bottom padding leaves room for fixed nav. */}
        <div className={`absolute inset-0 overflow-y-auto noscroll ${bottomNav ? 'pb-[92px]' : ''}`}>
          {children}
        </div>
        {/* Fixed bottom nav (rendered last so it stays on top) */}
        {bottomNav}
      </div>
      {/* Home indicator below frame */}
      <div className="flex justify-center mt-3 mb-2">
        <div className="w-32 h-1.5 rounded-full bg-ink-900/30"></div>
      </div>
    </div>
  );
}

/* ----------- Header (dark blue institutional) ----------- */
function DarkHeader({ title, onBack, subtitle, greeting, name, avatar=true }) {
  return (
    <div className="bg-ink-800 text-white px-5 pt-12 pb-6 rounded-b-[28px]">
      {onBack !== undefined && (
        <button onClick={onBack} className="flex items-center gap-2 text-white text-[17px] font-semibold mb-1">
          <IconBack size={22}/> {title}
        </button>
      )}
      {!onBack && title && !greeting && (
        <div className="text-[20px] font-bold tracking-tight">{title}</div>
      )}
      {subtitle && <div className="text-white/75 text-[14px] mt-1">{subtitle}</div>}
      {greeting && (
        <div className="flex items-end justify-between">
          <div>
            <div className="text-white/70 text-[13px] font-medium">Buenos días</div>
            <div className="text-[22px] font-bold tracking-tight mt-0.5">Hola, {name} <span className="ml-0.5">👋</span></div>
          </div>
          {avatar && <div className="w-11 h-11 rounded-full bg-white/25 ring-2 ring-white/20"></div>}
        </div>
      )}
    </div>
  );
}

/* ----------- Buttons ----------- */
function PrimaryButton({ children, onClick, disabled, full=true, type='button', loading=false }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`mi-btn mi-btn-primary ${full?'w-full':''} h-14 rounded-2xl bg-ink-800 text-white font-semibold text-[16px]
                  inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}>
      {loading && <Spinner/>} {children}
    </button>
  );
}
function GhostButton({ children, onClick, full=true }) {
  return (
    <button onClick={onClick}
      className={`mi-btn mi-btn-ghost ${full?'w-full':''} h-14 rounded-2xl border border-ink-800 text-ink-800 font-semibold text-[16px] bg-white`}>
      {children}
    </button>
  );
}
function Spinner({ size=16 }) {
  return (
    <svg className="mi-spin" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5"/>
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}
window.Spinner = Spinner;

/* ----------- Inputs ----------- */
function Field({ label, children, error }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-[13.5px] font-semibold text-ink-900">{label}</label>}
      {children}
      {error && <div className="text-[12px] text-red-600">{error}</div>}
    </div>
  );
}
function TextInput({ value, onChange, placeholder, type='text', readOnly, className='' }) {
  return (
    <input
      value={value ?? ''} onChange={e=>onChange?.(e.target.value)}
      placeholder={placeholder} type={type} readOnly={readOnly}
      className={`mi-input w-full h-12 rounded-2xl bg-chip px-4 text-[15px] text-ink-900 placeholder:text-mute outline-none ${className}`} />
  );
}
function Select({ value, onChange, options, placeholder='Seleccionar' }) {
  return (
    <div className="relative">
      <select value={value||''} onChange={e=>onChange?.(e.target.value)}
        className="w-full h-12 rounded-2xl bg-chip pl-4 pr-9 text-[15px] text-ink-900 appearance-none outline-none focus:ring-2 focus:ring-ink-800/30">
        <option value="" disabled>{placeholder}</option>
        {options.map(o=> <option key={o.value??o} value={o.value??o}>{o.label??o}</option>)}
      </select>
      <IconChev size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-mute pointer-events-none"/>
    </div>
  );
}

/* ----------- Chip / Tag / Badge ----------- */
function Chip({ children, active, onClick }) {
  return (
    <button onClick={onClick}
      className={`mi-chip px-3.5 h-9 rounded-full text-[13.5px] font-semibold
        ${active ? 'bg-ink-800 text-white' : 'bg-chip text-ink-900 hover:bg-line'}`}>
      {children}
    </button>
  );
}
function Badge({ children, tone='ok' }) {
  const tones = {
    ok:   'bg-okSoft text-ok',
    pend: 'bg-warnSoft text-warn',
    info: 'bg-ink-800/10 text-ink-800',
    ver:  'bg-ink-800 text-white',
  };
  return <span className={`inline-flex items-center px-2.5 h-6 rounded-full text-[11.5px] font-semibold ${tones[tone]}`}>{children}</span>;
}

/* ----------- Stars ----------- */
function Stars({ value=5, size=16, count=5, interactive=false, onChange }) {
  const [hover, setHover] = useState(0);
  const display = interactive && hover ? hover : value;
  return (
    <div className="flex items-center gap-0.5"
      onMouseLeave={()=>setHover(0)}>
      {Array.from({length:count}).map((_,i)=> {
        const on = i < display;
        return (
          <button key={i} type="button" disabled={!interactive}
            onMouseEnter={()=>interactive && setHover(i+1)}
            onClick={()=>interactive && onChange?.(i+1)}
            className={`mi-star ${on?'is-on':''} ${interactive?'cursor-pointer':''}`}>
            <IconStar size={size} filled={on}/>
          </button>
        );
      })}
    </div>
  );
}

/* ----------- Stepper progress ----------- */
function Stepper({ step, total }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({length: total}).map((_,i)=> (
        <div key={i} className={`h-1.5 flex-1 rounded-full ${i<step ? 'bg-ink-800' : 'bg-chip'}`}/>
      ))}
    </div>
  );
}

/* ----------- Bottom nav ----------- */
function BottomNav({ active, onChange, items }) {
  return (
    <div className="absolute bottom-0 inset-x-0 bg-white border-t border-line pt-2.5 pb-7 px-4 z-20">
      <div className="grid grid-cols-4 gap-1">
        {items.map(it => {
          const isActive = active === it.key;
          const I = it.icon;
          return (
            <button key={it.key} onClick={()=>onChange(it.key)}
              className="flex flex-col items-center gap-1 py-1">
              <div className={`w-10 h-7 rounded-lg flex items-center justify-center ${isActive?'bg-ink-800 text-white':'bg-chip text-mute'}`}>
                <I size={18}/>
              </div>
              <span className={`text-[11px] font-semibold ${isActive?'text-ink-800':'text-mute'}`}>{it.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ----------- Card wrapper ----------- */
function Card({ children, className='', interactive=true }) {
  return <div className={`${interactive?'mi-card':''} rounded-2xl bg-white border border-line p-4 ${className}`}>{children}</div>;
}

/* ----------- Avatar circle (placeholder) ----------- */
function Avatar({ size=44 }) {
  return <div className="rounded-full bg-mute/30" style={{ width:size, height:size }}/>;
}

/* ----------- Toast ----------- */
const ToastCtx = createContext(null);
function ToastHost({ children }) {
  const [msg, setMsg] = useState(null);
  const show = useCallback((text, tone='ok')=>{
    setMsg({ text, tone, id: Date.now() });
    setTimeout(()=>setMsg(m=> m && m.text===text ? null : m), 2400);
  },[]);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      {msg && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-8 z-50 px-4 py-3 rounded-2xl shadow-lg bg-ink-900 text-white text-[13.5px] font-medium">
          {msg.text}
        </div>
      )}
    </ToastCtx.Provider>
  );
}
const useToast = ()=> useContext(ToastCtx);

Object.assign(window, {
  PhoneFrame, DarkHeader, PrimaryButton, GhostButton,
  Field, TextInput, Select, Chip, Badge, Stars, Stepper, BottomNav, Card, Avatar,
  ToastHost, useToast,
});
