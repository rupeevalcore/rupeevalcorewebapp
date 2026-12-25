import type { Track } from "./content";

// Small, original vector illustrations. No JS animation, additional request, or WebGL.
export default function ProgrammeEmblem({ track }: { track: Track }) {
  const id = "emblem-" + track.key;
  const fill = (name: string) => `url(#${id}-${name})`;
  const face = fill("face"), side = fill("side"), gold = fill("gold");
  const paper = "#f5f4ed", ink = "#263f55";
  return <svg className="p43-emblem" viewBox="0 0 144 112" aria-hidden="true" focusable="false" fill="none">
    <defs>
      <linearGradient id={id+"-face"} x1="28" y1="13" x2="112" y2="98" gradientUnits="userSpaceOnUse"><stop stopColor="#adc7d5"/><stop offset="1" stopColor="#426680"/></linearGradient>
      <linearGradient id={id+"-side"} x1="30" y1="30" x2="120" y2="90" gradientUnits="userSpaceOnUse"><stop stopColor="#4c7087"/><stop offset="1" stopColor="#1d3548"/></linearGradient>
      <linearGradient id={id+"-gold"} x1="57" y1="5" x2="118" y2="96" gradientUnits="userSpaceOnUse"><stop stopColor="#f0d699"/><stop offset="1" stopColor="#b48a42"/></linearGradient>
    </defs>
    <ellipse cx="74" cy="98" rx="50" ry="8" fill="#122637" opacity=".15"/>
    {track.category === "ai" ? <>
      <path d="M24 34 77 13 123 32 123 72 72 95 24 75Z" fill={side}/>
      <path d="M24 34 77 13 123 32 72 54Z" fill={face}/><path d="M24 34 72 54 72 95 24 75Z" fill={ink}/>
      <path d="M51 43 78 32 99 41 72 52Z" fill={gold}/><path d="M72 52 99 41 99 62 72 73Z" fill="#b48a42"/><path d="M51 43 72 52 72 73 51 64Z" fill="#dbc082"/>
      <g stroke={paper} strokeWidth="2.2" strokeLinecap="round" opacity=".85"><path d="m35 52 7 3m-7 9 7 3m60 7 9-4m-9-10 9-4m-20 25 9-4"/></g>
    </> : track.audience === "school" ? <>
      <path d="M18 43 67 58 113 37 127 46 127 76 73 98 18 78Z" fill={side}/>
      <path d="M18 39 68 57 120 35 120 68 73 90 18 70Z" fill={face}/>
      <path d="M27 35 Q45 29 70 50 Q92 24 119 31 L119 64 Q93 67 72 80 Q50 61 27 63Z" fill={paper} stroke="#9caeb8"/>
      <path d="M70 50 72 80" stroke="#718997" strokeWidth="2"/>
      <g stroke="#8c9eaa" strokeWidth="2" strokeLinecap="round"><path d="m36 43 22 8m-22 0 22 8m-22 0 15 6m31-18 26-12m-26 20 26-12m-25 20 20-9"/></g>
      <ellipse cx="102" cy="30" rx="13" ry="16" fill="#a77b39"/><ellipse cx="98" cy="28" rx="13" ry="16" fill={gold} stroke="#f3d8a0"/><path d="M94 22h9m-9 4h7m-7-4c8 1 7 8 0 8l8 7" stroke={ink} strokeWidth="1.7" strokeLinecap="round"/>
    </> : track.audience === "college" ? <>
      <path d="M39 46 39 72 Q70 96 105 70 L105 44 73 60Z" fill={side}/>
      <path d="M12 34 72 9 132 34 132 45 73 70 12 45Z" fill={ink}/>
      <path d="M12 34 72 9 132 34 73 59Z" fill={face} stroke="#9ab5c6"/>
      <path d="M73 34 116 50 116 75" stroke="#e1c78f" strokeWidth="3" strokeLinecap="round"/>
      <path d="M111 75 121 75 124 90 108 90Z" fill={gold}/>
      <ellipse cx="73" cy="34" rx="6" ry="3.5" fill={gold}/>
      <path d="M37 83 93 74 107 82 49 94Z" fill={paper} stroke="#a7b6bd"/><path d="M37 83 49 94 49 100 37 89Z" fill="#9caeb8"/><path d="M49 94 107 82 107 88 49 100Z" fill="#d6d5c9"/><path d="m65 79 10 11" stroke="#b48a42" strokeWidth="4"/>
    </> : track.audience === "corporate" ? <>
      <path d="M49 28 49 19Q49 14 55 13L82 9Q89 9 89 17V28" stroke={ink} strokeWidth="8" strokeLinejoin="round"/>
      <path d="M20 38 104 23 128 40 128 81 45 99 20 81Z" fill={side}/>
      <path d="M20 38 104 23 128 40 45 55Z" fill={face}/><path d="M45 55 128 40 128 81 45 99Z" fill={ink}/>
      <path d="M20 39 45 55 45 99 20 81Z" fill={face}/><path d="m45 69 83-16" stroke="#b7c9d2" strokeWidth="1.5" opacity=".55"/>
      <path d="M80 57 94 54 94 68 80 71Z" fill={gold}/>
      <g fill={gold}><path d="m57 88 0-14 7-1 0 13z"/><path d="m68 86 0-19 7-2 0 19z"/><path d="m79 84 0-10 7-2 0 10z"/></g>
      <path d="m99 83 11-20 9 6" stroke="#b8d8c8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </> : <>
      <path d="M21 39 91 24 124 43 124 77 48 96 21 80Z" fill={side}/>
      <path d="M21 39 91 24 124 43 48 60Z" fill={face}/><path d="M48 60 124 43 124 77 48 96Z" fill={ink}/><path d="M21 39 48 60 48 96 21 80Z" fill={side}/>
      <path d="m37 35 58-15 18 12-58 16z" fill={paper}/><path d="m45 34 50-11" stroke="#7797a9" strokeWidth="2"/>
      <path d="M97 55 132 48 132 66 97 74Z" fill={face}/><ellipse cx="106" cy="63" rx="4" ry="5" fill={gold}/>
      <ellipse cx="67" cy="22" rx="15" ry="9" fill="#a77b39"/><ellipse cx="67" cy="17" rx="15" ry="9" fill={gold}/><path d="M63 13h8m-8 3h7m-7-3c7 0 7 5 0 5l7 3" stroke={ink} strokeWidth="1.2" strokeLinecap="round"/>
    </>}
  </svg>;
}
