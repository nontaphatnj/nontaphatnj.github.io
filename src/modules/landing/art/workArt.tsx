import type { ReactNode } from "react";

const SOFT = "rgb(var(--art-soft))";
const MID = "rgb(var(--art-mid))";
const CARD = "rgb(var(--card))";
const INK = "rgb(var(--ink))";
const MUTED = "rgb(var(--muted))";
const STOP = "rgb(var(--art-stop))";
const ACCENT = "rgb(var(--accent))";

/** One drawing per work item, on a 320 x 150 canvas. Grey is the system, orange is what moves. */
export const WORK_ART: Record<string, ReactNode> = {
    // Private servers go out through one gateway. Traffic from the internet stops before it.
    "nat-gateway": (
        <>
            {[31, 75, 119].map((y) => (
                <g key={y}>
                    <path d={`M56 ${y}H86C122 ${y} 126 75 160 75`} fill="none" stroke={MID} strokeWidth={2} />
                    <path
                        className="art-flow"
                        d={`M56 ${y}H86C122 ${y} 126 75 160 75`}
                        fill="none"
                        stroke={ACCENT}
                        strokeWidth={6}
                    />
                    <rect x={24} y={y - 16} width={32} height={32} rx={9} fill={SOFT} />
                    <circle cx={40} cy={y} r={4} fill={MID} />
                </g>
            ))}
            <path d="M160 62H250" stroke={MID} strokeWidth={2} />
            <path className="art-flow art-fast" d="M160 62H250" stroke={ACCENT} strokeWidth={6} />
            <path d="M250 90H212" stroke={MID} strokeWidth={2} />
            <path className="art-flow" d="M250 90H212" stroke={MID} strokeWidth={6} />
            <path d="M200 84L212 96M212 84L200 96" stroke={STOP} strokeWidth={3} strokeLinecap="round" />
            <circle cx={164} cy={75} r={25} fill={ACCENT} />
            <circle cx={164} cy={75} r={9} fill={CARD} />
            <circle cx={270} cy={75} r={26} fill={SOFT} />
            <path
                d="M244 75H296M270 49C255 62 255 88 270 101C285 88 285 62 270 49"
                fill="none"
                stroke={MID}
                strokeWidth={2.5}
                strokeLinejoin="round"
            />
        </>
    ),
    // Site to site: two places share one closed tunnel.
    "ipsec-gateway": (
        <g transform="translate(0 -8)" fontSize={13}>
            <rect x={70} y={58} width={180} height={44} fill={SOFT} />
            <path className="art-flow" d="M80 72H244" stroke={ACCENT} strokeWidth={6} />
            <path className="art-flow art-back" d="M80 88H244" stroke={ACCENT} strokeWidth={6} opacity={0.4} />
            <circle cx={160} cy={80} r={27} fill={CARD} />
            <path d="M152 78V71a8 8 0 0 1 16 0V78" fill="none" stroke={ACCENT} strokeWidth={4} />
            <rect x={147} y={77} width={26} height={19} rx={5} fill={ACCENT} />
            <path d="M20 118V32a8 8 0 0 1 8-8H68a8 8 0 0 1 8 8V118Z" fill={MID} />
            <path d="M33 42H43M53 42H63M33 62H43M53 62H63M33 82H43M53 82H63" stroke={CARD} strokeWidth={9} />
            <path d="M48 118V102" stroke={CARD} strokeWidth={12} />
            <path d="M244 118V56a8 8 0 0 1 8-8H264V32a8 8 0 0 1 8-8H296a8 8 0 0 1 8 8V118Z" fill={MID} />
            <path d="M279 42H289M279 62H289M279 82H289M254 66H264M254 86H264" stroke={CARD} strokeWidth={9} />
            <path d="M284 118V102" stroke={CARD} strokeWidth={12} />
            <text x={48} y={138} textAnchor="middle" fill={INK}>
                Site A
            </text>
            <text x={274} y={138} textAnchor="middle" fill={INK}>
                Site B
            </text>
        </g>
    ),
    // A list of instances. The first one is moving to another host.
    "admin-console": (
        <g fontSize={11}>
            <rect x={20} y={6} width={280} height={170} rx={16} fill={SOFT} />
            <text x={36} y={27} fontWeight={600} fill={INK}>
                Instances
            </text>
            <rect x={28} y={38} width={264} height={46} rx={9} fill={CARD} />
            <text x={40} y={56} fill={INK}>
                web-01
            </text>
            <g className="art-moving">
                <text x={112} y={56} fill={MUTED}>
                    host-1 → host-2
                </text>
                <text x={280} y={56} textAnchor="end" fill={ACCENT}>
                    Migrating
                </text>
            </g>
            <g className="art-moved">
                <text x={112} y={56} fill={MUTED}>
                    host-2
                </text>
                <text x={280} y={56} textAnchor="end" fill={MUTED}>
                    Active
                </text>
            </g>
            <rect x={40} y={67} width={240} height={6} rx={3} fill={SOFT} />
            <rect className="art-progress" x={40} y={67} width={240} height={6} rx={3} fill={ACCENT} />
            {["db-01", "app-01"].map((name, index) => (
                <g key={name} transform={`translate(0 ${index * 31})`}>
                    <rect x={28} y={89} width={264} height={26} rx={9} fill={CARD} />
                    <text x={40} y={106} fill={INK}>
                        {name}
                    </text>
                    <text x={112} y={106} fill={MUTED}>
                        host-{index + 1}
                    </text>
                    <text x={280} y={106} textAnchor="end" fill={MUTED}>
                        Active
                    </text>
                </g>
            ))}
        </g>
    ),
    // Only the traffic that a rule allows gets to the server.
    "security-groups": (
        <g fontSize={13}>
            {["SSH", "HTTPS", "MySQL"].map((name, index) => {
                const y = 31 + index * 44;
                const allowed = name === "HTTPS";
                const line = allowed ? `M108 ${y}H236` : `M108 ${y}H150`;
                return (
                    <g key={name}>
                        <path d={line} stroke={MID} strokeWidth={2} />
                        <path className="art-flow" d={line} stroke={allowed ? ACCENT : MID} strokeWidth={6} />
                        <rect x={24} y={y - 17} width={84} height={34} rx={10} fill={SOFT} />
                        <text x={66} y={y + 5} textAnchor="middle" fill={INK}>
                            {name}
                        </text>
                        {!allowed && (
                            <path
                                d={`M150 ${y - 6}L162 ${y + 6}M162 ${y - 6}L150 ${y + 6}`}
                                stroke={STOP}
                                strokeWidth={3}
                                strokeLinecap="round"
                            />
                        )}
                    </g>
                );
            })}
            <path d="M178 14V52M178 98V136" stroke={MID} strokeWidth={10} strokeLinecap="round" />
            <rect x={236} y={39} width={60} height={72} rx={14} fill={MID} />
            {[57, 75, 93].map((y) => (
                <path key={y} d={`M253 ${y}H279`} stroke={CARD} strokeWidth={5} strokeLinecap="round" />
            ))}
        </g>
    ),
    // One template with versions creates several resources.
    "heat-templates": (
        <g fontSize={13}>
            {[31, 75, 119].map((y) => (
                <g key={y}>
                    <path d={`M120 75C160 75 160 ${y} 200 ${y}`} fill="none" stroke={MID} strokeWidth={2} />
                    <path
                        className="art-flow"
                        d={`M120 75C160 75 160 ${y} 200 ${y}`}
                        fill="none"
                        stroke={ACCENT}
                        strokeWidth={6}
                    />
                </g>
            ))}
            <rect x={36} y={8} width={92} height={122} rx={12} fill={MID} />
            <rect x={24} y={18} width={94} height={124} rx={12} fill={SOFT} stroke={CARD} strokeWidth={4} />
            <rect x={36} y={31} width={32} height={21} rx={7} fill={ACCENT} />
            <text x={52} y={46} textAnchor="middle" fontWeight={600} fill={CARD}>
                v2
            </text>
            {[70, 88, 106, 124].map((y, index) => (
                <path
                    key={y}
                    d={`M${index % 2 ? 50 : 39} ${y}H${index % 2 ? 98 : 84}`}
                    stroke={MID}
                    strokeWidth={6}
                    strokeLinecap="round"
                />
            ))}
            {["Server", "Network", "Disk"].map((name, index) => (
                <g key={name} transform={`translate(0 ${index * 44})`}>
                    <rect x={200} y={14} width={98} height={34} rx={10} fill={SOFT} />
                    <text x={249} y={36} textAnchor="middle" fill={INK}>
                        {name}
                    </text>
                </g>
            ))}
        </g>
    ),
};
