import { useId } from "react";

export default function MetalArt({kind = "ring", silver = false}: {kind?: string; silver?: boolean}) {
  const id = useId().replace(/:/g, "");
  const colors = silver
    ? ["#606973","#f3f5f7","#919ba5","#d9e0e5","#535b65"]
    : ["#77501b","#fff0b0","#bd8531","#f5d477","#704818"];
  const metal = `url(#${id}metal)`;
  return <svg viewBox="0 0 400 300" role="img" aria-label="Illustration of a precious metal product" className="w-full h-auto">
    <defs>
      <radialGradient id={id+"bg"}><stop stopColor="#383129"/><stop offset="1" stopColor="#171513"/></radialGradient>
      <linearGradient id={id+"metal"} x1="0" y1="0" x2="1" y2="1">
        {colors.map((c,i)=><stop key={c} offset={i/4} stopColor={c}/>)}
      </linearGradient>
    </defs>
    <rect width="400" height="300" rx="14" fill={`url(#${id}bg)`}/>
    <ellipse cx="204" cy="248" rx="112" ry="15" fill="#080706" opacity=".55"/>
    {kind==="bar" ? <g transform="rotate(-12 200 150)">
      <path d="M112 108 L263 87 292 122 140 146 Z" fill={metal}/>
      <path d="M112 108 L140 146 140 216 112 177 Z" fill={colors[0]}/>
      <path d="M140 146 L292 122 292 190 140 216 Z" fill={metal}/>
      <path d="M157 151 L278 132 278 178 157 199 Z" fill="none" stroke={colors[0]} strokeWidth="2"/>
      <text x="220" y="169" fill={colors[0]} fontSize="17" textAnchor="middle" transform="rotate(-9 220 169)">999.9</text>
    </g> : kind==="chain" || kind==="cuff" ? <g transform="rotate(-18 200 150)">
      <ellipse cx="200" cy="150" rx="91" ry="76" fill="none" stroke={metal} strokeWidth={kind==="cuff"?18:12} strokeDasharray={kind==="cuff"?undefined:"8 3"}/>
      <ellipse cx="200" cy="148" rx="91" ry="76" fill="none" stroke={colors[1]} strokeWidth="2" opacity=".7"/>
    </g> : <g transform="rotate(-22 200 155)">
      <ellipse cx="200" cy="158" rx="74" ry="87" fill="none" stroke={colors[0]} strokeWidth="23"/>
      <ellipse cx="200" cy="151" rx="74" ry="87" fill="none" stroke={metal} strokeWidth="20"/>
      <ellipse cx="200" cy="151" rx="78" ry="90" fill="none" stroke={colors[1]} strokeWidth="2" opacity=".8"/>
    </g>}
  </svg>;
}
