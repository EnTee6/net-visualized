import type { Lang } from '../../types/course';

export function Laptop() {
  return (
    <g stroke="#574339" strokeWidth="1.4" strokeLinejoin="round">
      <path fill="#a59b93" d="M-53 -2l65 33 44 -23V3L-53 -7Z" />
      <path fill="#ede5dd" d="M-53 -7l65 33 44 -23 -65 -33Z" />
      <path fill="#42484e" d="M-53 -7l-6 -61 66 32 5 62Z" />
      <path fill="#9bc7d6" d="M-48 -11l-5 -48 55 27 4 48Z" />
      <g transform="matrix(1 .49 .09 1 -47 -51)" stroke="none">
        <rect width="44" height="33" rx="2" fill="#fff8ef" />
        <path stroke="#dc835a" strokeWidth="6" d="M0 3H44" />
        <path stroke="#558097" strokeWidth="3" d="M6 14H34M6 20H25M6 26H30" />
      </g>
      <g transform="matrix(1 .5 -1 .5 -36 -1)" stroke="none" fill="#615953">
        {[0,6,12,18].map(i => <path key={i} stroke="#615953" strokeWidth="4" strokeDasharray="5 1" d={`M0 ${-i}h48`} />)}
        <rect x="15" y="-31" width="18" height="9" rx="2" fill="#b6ada7" />
      </g>
    </g>
  );
}

export function ServerRack() {
  return (
    <g stroke="#574339" strokeWidth="1.4" strokeLinejoin="round">
      {[0,-25,-50].map(y => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path fill="#acc5b8" d="M-49 -26v23l52 26 46 -23v-23Z" />
          <path fill="#689a8f" d="M3 0v23L49 0v-23Z" />
          <path fill="#daefe4" d="M-49 -26L-3 -49 49 -23 3 0Z" />
          <g transform="matrix(1 .5 0 1 -44 -19)">
            <rect width="40" height="12" rx="2" fill="#384a49" />
            <path stroke="#c8e5ca" strokeDasharray="2 2" strokeWidth="6" d="M4 6h16" />
            <circle cx="33" cy="6" r="3" fill="#bafa96" />
          </g>
        </g>
      ))}
    </g>
  );
}

function Router({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <use href="#route-base" />
      <path fill="#db8760" d="M-46 -31v23a46 21 0 0 0 92 0v-23" />
      <path fill="#ae5e40" d="M0 -11v24Q46 12 46 -8v-23Z" />
      <ellipse cy="-31" rx="46" ry="21" fill="#ffcfaa" />
      <path d="M-25 -42l50 22m-50 0l50 -22M-15 -42h-10l3 5M15 -20h10l-3 -5M-15 -20h-10l3 -5M15 -42h10l-3 5" fill="none" strokeWidth="2.4" />
      {[-30,-19,-8].map(i => <rect key={i} x={i} y={-4+i/6} width="7" height="6" rx="1" fill="#443b37" />)}
      {[14,22,30].map(i => <circle key={i} cx={i} cy={2-i/5} r="2.3" fill="#daffac" />)}
      <text y="78">Router {n}</text>
    </g>
  );
}

export function InternetRoute({ lang }: { lang: Lang }) {
  return (
    <g className="route-art" stroke="#574339" strokeWidth="1.4" strokeLinejoin="round" textAnchor="middle">
      <defs>
        <g id="route-base">
          <path fill="#593323" opacity=".14" stroke="none" transform="translate(0 17)" d="M-78 0L0 -40 78 0 0 40Z" />
          <path fill="#ead1bb" d="M-78 0v11l78 40 78 -40V0Z" />
          <path fill="#d8b699" d="M0 40v11l78 -40V0Z" />
          <path fill="#fff0dc" d="M-78 0L0 -40 78 0 0 40Z" />
          <path fill="#6e4431" opacity=".14" stroke="none" d="M-56 1L0 -27 56 1 0 29Z" />
        </g>
        <path id="packet-path" d="M88 204L224 100 376 224 512 120" />
      </defs>
      <use href="#packet-path" stroke="#b86641" strokeWidth="9" fill="none" />
      <use href="#packet-path" stroke="#ffc091" strokeWidth="5" fill="none" />
      <g transform="translate(88 204)">
        <use href="#route-base" />
        <Laptop />
        <text y="78">{lang === 'vi' ? 'Máy khách' : 'Client'}</text>
      </g>
      <Router x={224} y={100} n={1} />
      <Router x={376} y={224} n={2} />
      <g transform="translate(512 120)">
        <use href="#route-base" />
        <ServerRack />
        <text y="78">{lang === 'vi' ? 'Máy chủ' : 'Server'}</text>
      </g>
      <g className="route-packet">
        <circle r="13" fill="#f48843" opacity=".25" stroke="none" />
        <rect x="-10" y="-7" width="20" height="14" rx="2" fill="#fff9dc" />
        <path d="M-10 -6L0 1 10 -6" fill="none" />
      </g>
    </g>
  );
}
