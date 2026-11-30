import VisibleDecoration from "@/components/visible-decoration";

const circuitPaths = [
  "M0 95 H150 L190 55 H390 L430 15 V0",
  "M0 200 H75 L115 160 V90 L150 55 H260",
  "M0 355 H95 L145 405 H260 L310 455 V600",
  "M95 0 V30 L135 70 H305 L345 30 H580",
  "M1200 80 H1040 L995 35 H840 L805 0",
  "M1200 210 H1130 L1085 165 V110 L1035 60 H940",
  "M1200 390 H1090 L1045 435 H905 L850 490 V600",
  "M1200 530 H1160 L1100 470 V330 L1140 290 H1200",
  "M0 515 H135 L185 565 H410 L445 600",
  "M660 600 V570 L710 520 H950 L995 565 H1120",
];


export default function TerminalCircuits() {
  return <VisibleDecoration className="hero-circuit-backdrop">
        <svg className="hero-circuits" viewBox="0 0 1200 600" preserveAspectRatio="none" fill="none">
          {circuitPaths.map((path, index) => <g key={path}>
            <path className="circuit-trace" d={path} />
            {[0, 1].map((snake) => {
              const timing = { animationDelay: `${index * -.73 - snake * 2.5}s` };
              return <g key={snake}>
                <path className="circuit-snake-tail" d={path} pathLength={100} style={timing} />
                <path className="circuit-snake-body" d={path} pathLength={100} style={timing} />
                <path className="circuit-signal" d={path} pathLength={100} style={timing} />
              </g>;
            })}
          </g>)}
          {[ [150,55], [260,55], [145,405], [305,70], [995,35], [940,60], [1045,435], [1140,290], [185,565], [710,520] ].map(([cx, cy], index) => <circle className="circuit-node" key={index} cx={cx} cy={cy} r="4" style={{ animationDelay: `${index * -.5}s` }} />)}
        </svg>
      </VisibleDecoration>;
}
