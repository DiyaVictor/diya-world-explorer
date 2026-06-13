// Bespoke layered SVG silhouettes for each destination gate. Each set has a
// far (gl-3), mid (gl-2) and near (gl-1) layer for parallax depth, plus an
// optional sun/moon disc.

export const TokyoArt = () => (
  <>
    <div className="sun" style={{ width: 130, height: 130, right: '12%', top: '14%', background: 'radial-gradient(circle,#ff8fa3,#ff6b8a 60%,transparent 70%)', opacity: 0.5 }} />
    <svg className="gl-3" viewBox="0 0 1000 180" preserveAspectRatio="none" height="180"><path d="M0 180 L300 180 L420 60 Q500 20 580 60 L700 180 Z" fill="#2a1220" /></svg>
    <svg className="gl-2" viewBox="0 0 1000 150" preserveAspectRatio="none" height="150"><path d="M0 150 V90 h45 V60 h28 v30 h60 V40 h30 v50 h70 V70 h40 v20 h620 Z" fill="#471a2e" /><rect x="320" y="30" width="10" height="120" fill="#471a2e" /><rect x="290" y="55" width="70" height="8" fill="#471a2e" /></svg>
    <svg className="gl-1" viewBox="0 0 1000 120" preserveAspectRatio="none" height="120">
      <path d="M430 120 V52 h14 V38 h-22 l8 -16 h80 l8 16 h-22 v14 h14 v68 Z" fill="#7c2440" />
      <path d="M398 24 h144 l10 -14 H388 Z" fill="#93304e" />
      <path d="M0 120 V80 h60 V55 h35 v25 h75 V65 h45 v15 h120 v40 Z M680 120 V75 h50 V50 h32 v25 h70 V62 h42 v58 Z" fill="#6b1f38" />
    </svg>
  </>
);

export const NewYorkArt = () => (
  <>
    <svg className="gl-3" viewBox="0 0 1000 180" preserveAspectRatio="none" height="180"><path d="M0 180 V100 h38 V70 h24 v30 h55 V50 h30 v50 h70 V80 h45 v20 h60 V40 h35 v60 h70 V65 h50 v35 h80 V55 h40 v45 h75 V75 h48 v25 h70 V90 h50 v90 Z" fill="#101b33" /></svg>
    <svg className="gl-2" viewBox="0 0 1000 150" preserveAspectRatio="none" height="150"><path d="M0 150 V85 h50 V45 h30 v40 h70 V30 h35 l5 -18 5 18 v55 h80 V55 h45 v30 h90 V20 h45 v65 h75 V50 h55 v35 h85 V65 h50 v85 Z" fill="#16264a" /></svg>
    <svg className="gl-1" viewBox="0 0 1000 120" preserveAspectRatio="none" height="120"><path d="M0 120 V70 h60 V30 h38 v40 h85 V15 l8 -12 8 12 v55 h95 V40 h55 v30 h105 V25 h55 v45 h90 V55 h65 v65 Z" fill="#1d3261" />
      <g fill="#6aa7ff" opacity="0.5"><rect x="70" y="40" width="4" height="4" /><rect x="80" y="52" width="4" height="4" /><rect x="195" y="30" width="4" height="4" /><rect x="350" y="50" width="4" height="4" /><rect x="510" y="38" width="4" height="4" /><rect x="640" y="42" width="4" height="4" /><rect x="780" y="62" width="4" height="4" /></g></svg>
  </>
);

export const ParisArt = () => (
  <>
    <div className="sun" style={{ width: 180, height: 180, left: '14%', top: '18%', background: 'radial-gradient(circle,#ffd9a0,#e9a85e 55%,transparent 70%)', opacity: 0.4 }} />
    <svg className="gl-2" viewBox="0 0 1000 160" preserveAspectRatio="none" height="160"><path d="M0 160 V110 h80 V85 h50 v25 h90 V95 h60 v15 h180 v50 Z M720 160 V105 h70 V80 h45 v25 h95 v55 Z" fill="#3d2a1c" /></svg>
    <svg className="gl-1" viewBox="0 0 1000 150" preserveAspectRatio="none" height="150">
      <path d="M500 10 L470 90 h18 L455 150 h90 L515 90 h18 Z M480 70 h40 M465 110 h70" fill="#5a3c24" />
      <path d="M465 112 h70 v6 h-70 Z M482 72 h36 v5 h-36 Z" fill="#6e4a2c" />
      <path d="M0 150 V100 h70 V70 h45 v30 h95 v50 Z M790 150 V95 h65 V68 h42 v27 h103 v55 Z" fill="#4a3220" />
    </svg>
  </>
);

export const SingaporeArt = () => (
  <>
    <svg className="gl-2" viewBox="0 0 1000 160" preserveAspectRatio="none" height="160"><path d="M0 160 V100 h55 V70 h35 v30 h75 V55 h40 v45 h95 V80 h50 v80 Z M740 160 V90 h60 V60 h40 v30 h90 v70 Z" fill="#0c2e26" /></svg>
    <svg className="gl-1" viewBox="0 0 1000 140" preserveAspectRatio="none" height="140">
      <g fill="#114739"><rect x="380" y="55" width="22" height="85" /><rect x="412" y="55" width="22" height="85" /><rect x="444" y="55" width="22" height="85" /></g>
      <path d="M362 52 Q423 18 484 52 l-8 10 Q423 32 370 62 Z" fill="#1a6b54" />
      <g fill="#0f3d31"><path d="M120 140 V90 q0 -28 22 -28 q22 0 22 28 v50 Z" /><path d="M180 140 V80 q0 -34 26 -34 q26 0 26 34 v60 Z" /><path d="M250 140 V95 q0 -24 19 -24 q19 0 19 24 v45 Z" /></g>
      <g stroke="#3fd9a0" strokeWidth="2" opacity="0.6" fill="none"><path d="M142 62 v-18 M206 46 v-20 M269 71 v-16" /><circle cx="142" cy="40" r="4" fill="#3fd9a0" /><circle cx="206" cy="22" r="5" fill="#3fd9a0" /><circle cx="269" cy="51" r="3.5" fill="#3fd9a0" /></g>
      <path d="M700 140 V85 h45 V55 h30 v30 h70 V70 h45 v70 Z" fill="#114739" />
    </svg>
  </>
);

export const SafariArt = () => (
  <>
    <div className="sun" style={{ width: 220, height: 220, left: '50%', top: '24%', translate: '-50% 0', background: 'radial-gradient(circle,#ffd089,#ff9d4d 55%,transparent 72%)', opacity: 0.55 }} />
    <svg className="gl-2" viewBox="0 0 1000 140" preserveAspectRatio="none" height="140"><path d="M0 140 Q250 95 500 110 T1000 100 V140 Z" fill="#3d2410" /></svg>
    <svg className="gl-1" viewBox="0 0 1000 130" preserveAspectRatio="none" height="130">
      <path d="M0 130 Q250 105 500 115 T1000 108 V130 Z" fill="#52300f" />
      <g fill="#2e1c08"><rect x="148" y="62" width="5" height="55" /><path d="M138 62 q12 -16 36 -10 q20 -22 44 -6 q22 -8 26 12 q-10 14 -34 10 q-18 12 -40 2 q-26 4 -32 -8" /></g>
      <g fill="#2e1c08"><path d="M800 80 q14 -14 38 -8 q18 -16 38 -2 q14 6 8 18 q-20 10 -42 4 q-24 8 -42 -12" /><rect x="818" y="76" width="5" height="42" /></g>
      <g fill="#241404"><path d="M560 116 l6 -26 4 -16 6 -8 8 -2 4 6 -2 8 6 2 -2 30 -6 -1 1 -22 -5 -2 -4 28 -5 -1 2 -24 -4 -1 -4 29 Z" /><ellipse cx="592" cy="70" rx="3" ry="4" /></g>
    </svg>
  </>
);

export const IcelandArt = () => (
  <>
    <svg className="gl-3" viewBox="0 0 1000 170" preserveAspectRatio="none" height="170"><path d="M0 170 L220 60 L380 130 L560 30 L740 120 L900 70 L1000 170 Z" fill="#0e2733" /></svg>
    <svg className="gl-2" viewBox="0 0 1000 140" preserveAspectRatio="none" height="140"><path d="M0 140 L180 70 L330 115 L520 40 L700 105 L1000 140 Z" fill="#143b4a" /><path d="M495 56 L520 40 L545 56 L520 64 Z" fill="#bfeef5" /></svg>
    <svg className="gl-1" viewBox="0 0 1000 110" preserveAspectRatio="none" height="110"><path d="M0 110 L160 60 L300 95 L470 35 L650 90 L820 55 L1000 110 Z" fill="#1b5468" /><path d="M445 51 L470 35 L497 51 L470 60 Z" fill="#dff7fb" /></svg>
  </>
);

export const CITY_ART = {
  tokyo: TokyoArt, newyork: NewYorkArt, paris: ParisArt,
  singapore: SingaporeArt, safari: SafariArt, iceland: IcelandArt,
};
