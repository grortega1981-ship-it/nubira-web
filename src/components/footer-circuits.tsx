import VisibleDecoration from "@/components/visible-decoration";

const routes = [
  "M0 26 H190 L220 56 H425 L455 26 H610",
  "M0 100 H85 L120 65 H270 L305 100 H465",
  "M0 180 H180 L210 150 H360 L390 180 H580",
  "M1400 32 H1240 L1210 62 H1015 L985 32 H815",
  "M1400 108 H1310 L1275 73 H1130 L1095 108 H930",
  "M1400 190 H1245 L1215 160 H1070 L1040 190 H870",
  "M325 0 V35 L355 65 H635 L665 95 V220",
  "M1085 0 V40 L1055 70 H785 L755 100 V220",
];

export default function FooterCircuits() {
  return <VisibleDecoration className="footer-circuits">
    <svg viewBox="0 0 1400 220" preserveAspectRatio="none" fill="none">
      {routes.map((path, index) => <g key={path}>
        <path className="circuit-trace" d={path} />
        {[0, 1].map(snake => {
          const style = { animationDelay: `${index * -.9 - snake * 5}s` };
          return <g key={snake}>
            <path className="circuit-snake-tail" d={path} pathLength={100} style={style} />
            <path className="circuit-snake-body" d={path} pathLength={100} style={style} />
            <path className="circuit-signal" d={path} pathLength={100} style={style} />
          </g>;
        })}
      </g>)}
    </svg>
  </VisibleDecoration>;
}
