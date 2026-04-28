// Lightweight inline SVG icons. Stroke-based, currentColor.
const Icon = ({ d, size=20, fill="none", stroke="currentColor", sw=1.8, children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
       strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {d ? <path d={d} /> : children}
  </svg>
);

const IconBack    = (p)=> <Icon {...p} d="M15 18l-6-6 6-6"/>;
const IconCheck   = (p)=> <Icon {...p} d="M5 12l5 5 9-11"/>;
const IconX       = (p)=> <Icon {...p} d="M6 6l12 12M18 6L6 18"/>;
const IconPlus    = (p)=> <Icon {...p} d="M12 5v14M5 12h14"/>;
const IconMinus   = (p)=> <Icon {...p} d="M5 12h14"/>;
const IconSearch  = (p)=> <Icon {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></Icon>;
const IconClock   = (p)=> <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>;
const IconPin     = (p)=> <Icon {...p}><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></Icon>;
const IconUsers   = (p)=> <Icon {...p}><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.6-3.4 3.4-5.4 6.5-5.4S15 16.6 15.6 20"/><circle cx="17" cy="9" r="2.6"/><path d="M21.5 20c-.4-2.6-2-4.2-4.2-4.5"/></Icon>;
const IconMail    = (p)=> <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 7 8.5-7"/></Icon>;
const IconBolt    = (p)=> <Icon {...p} fill="currentColor" stroke="none" d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>;
const IconCal     = (p)=> <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></Icon>;
const IconHome    = (p)=> <Icon {...p}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></Icon>;
const IconCar     = (p)=> <Icon {...p}><path d="M4 13l1.5-4.5A2 2 0 0 1 7.4 7h9.2a2 2 0 0 1 1.9 1.5L20 13"/><rect x="3" y="13" width="18" height="6" rx="2"/><circle cx="7.5" cy="17" r="1.2" fill="currentColor"/><circle cx="16.5" cy="17" r="1.2" fill="currentColor"/></Icon>;
const IconHistory = (p)=> <Icon {...p}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v4h4"/><path d="M12 8v4l3 2"/></Icon>;
const IconUser    = (p)=> <Icon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></Icon>;
const IconWallet  = (p)=> <Icon {...p}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12.5h3"/><path d="M3 9h13a2 2 0 0 1 2 2v0"/></Icon>;
const IconArrowUp = (p)=> <Icon {...p} d="M12 19V5M5 12l7-7 7 7"/>;
const IconArrowR  = (p)=> <Icon {...p} d="M5 12h14M13 5l7 7-7 7"/>;
const IconChev    = (p)=> <Icon {...p} d="M6 9l6 6 6-6"/>;
const IconStar    = ({size=20, filled=true, ...rest})=> (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled?"#F4B400":"none"} stroke={filled?"#F4B400":"#C8CBD6"} strokeWidth="1.6" {...rest}>
    <path d="M12 3.6l2.7 5.6 6.1.9-4.4 4.3 1.0 6.1L12 17.7 6.6 20.5l1-6.1-4.4-4.3 6.1-.9z"/>
  </svg>
);
const IconUserCheck = (p)=> <Icon {...p}><circle cx="10" cy="8" r="4"/><path d="M2 21c1.4-4 4.2-6 8-6 1.5 0 2.8.3 3.9.8"/><path d="M16 14l2.2 2.2L22 12.4"/></Icon>;
const IconCard    = (p)=> <Icon {...p}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></Icon>;
const IconDots    = (p)=> <Icon {...p}><circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/></Icon>;
const IconBattery = ({size=22, ...r})=> (
  <svg width={size} height={12} viewBox="0 0 26 12" {...r}>
    <rect x="0.5" y="0.5" width="22" height="11" rx="2.5" fill="none" stroke="currentColor"/>
    <rect x="2" y="2" width="19" height="8" rx="1.5" fill="currentColor"/>
    <rect x="23.5" y="3.5" width="2" height="5" rx="1" fill="currentColor"/>
  </svg>
);

Object.assign(window, {
  Icon, IconBack, IconCheck, IconX, IconPlus, IconMinus, IconSearch, IconClock, IconPin,
  IconUsers, IconMail, IconBolt, IconCal, IconHome, IconCar, IconHistory, IconUser, IconWallet,
  IconArrowUp, IconArrowR, IconChev, IconStar, IconUserCheck, IconCard, IconDots, IconBattery
});
