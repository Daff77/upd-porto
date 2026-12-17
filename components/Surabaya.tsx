export function Surabaya() {
  return (
    <svg viewBox="0 0 260 86" className="skyline mr-10 w-56 text-neutral-600 dark:text-neutral-400"
      role="img" aria-label="Surabaya skyline with Tugu Pahlawan and the Suramadu Bridge">
      <circle className="day" cx="176" cy="36" r="17" fill="#ff914d" />
      <g className="night" fill="#ffda94">
        <path d="M177 7a13 13 0 1 0 13 19 15 15 0 0 1-13-19" />
        {[[12,26],[39,10],[83,23],[113,8],[156,15],[239,24],[214,7],[97,35]].map(([x,y]) =>
          <path key={x} transform={`translate(${x} ${y})`} d="M0-3 1-1 3 0 1 1 0 3-1 1-3 0-1-1Z" />)}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M5 69H255M22 75H79M61 80H96M110 74H158M175 75H216M194 81H230" opacity=".5"/>
        <path d="M10 69V48H24V69M24 39H39V69M27 39V34H36V39M42 69V62H64V69M45 62V58H61V62M49 58L52 15Q53 9 54 15L57 58M67 69V46H79V69M81 69V34L94 29V69M94 50H104V69" />
        <path d="M105 61Q177 52 251 61M105 65Q177 56 251 65M140 69V21H144V69M211 69V21H215V69" />
        {[142,213].map(x => (
          <path key={x} transform={`translate(${x} 0)`} strokeWidth="1" d="M-33 59L-2 25M-23 58L-2 31M-13 57L-2 37M33 59L2 25M23 58L2 31M13 57L2 37" />
        ))}
      </g>
      <path stroke="currentColor" strokeWidth="3" strokeDasharray="3 3" className="windows"
        d="M15 53V66M20 53V62M29 44V60M34 44V66M72 50V63M86 39V64M90 45V59M99 54V67" />
      <path className="night" d="M108 62Q177 53 248 62" stroke="#ffba62" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 8" fill="none" />
    </svg>
  );
}
