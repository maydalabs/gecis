import type { View } from "../lib/model";
export function Chevron({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {back ? (
        <path d="M3 5v6h6M3 11a9 9 0 1 1 1 6" />
      ) : (
        <path d="M4 12h16M13 5l7 7-7 7" />
      )}
    </svg>
  );
}
// Decorative pattern, deliberately no camera access, encoded ticket or QR payload.
const cells = Array.from({ length: 441 }, (_, i) => [
  i % 21,
  Math.floor(i / 21),
]).filter(([x, y]) => {
  if (((x < 8 || x > 12) && y < 8) || (x < 8 && y > 12)) return false;
  return (17 * x * x + 11 * y * y + 13 * x * y + 7 * x) % 23 < 11;
});
export function TicketArt({
  scanning,
  done,
}: {
  scanning: boolean;
  done: boolean;
}) {
  return (
    <svg className="ticket" viewBox="0 0 368 174" aria-hidden="true">
      <defs>
        <clipPath id="ticketshape">
          <path d="M12 0H246a8 8 0 0 0 16 0h94q12 0 12 12v150q0 12-12 12h-94a8 8 0 0 0-16 0H12q-12 0-12-12V12Q0 0 12 0Z" />
        </clipPath>
        <clipPath id="sea">
          <rect x="0" y="0" width="254" height="175" />
        </clipPath>
      </defs>
      <g clipPath="url(#ticketshape)">
        <path fill="#ffe58b" d="M0 0h368v174H0z" />
        <g clipPath="url(#sea)">
          <circle cx="215" cy="90" r="43" fill="#ff6942" />
          <path
            d="M166 30q7-6 14 2 1-9 10-9m3 14q6-4 9 1 2-6 7-6"
            stroke="#0d2147"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <g fill="#0d2147" fontWeight="800" fontFamily="Manrope, sans-serif">
            <text x="15" y="47" fontSize="44" letterSpacing="-3.2">
              KIYI
            </text>
            <text x="15" y="89" fontSize="44" letterSpacing="-3.2">
              SESİ
            </text>
            <text x="111" y="64" fontSize="18" letterSpacing="-1">
              ’27
            </text>
          </g>
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d="M-8 124 Q42 98 96 121 T210 110 T305 101"
              transform={"translate(0 " + i * 9 + ")"}
              stroke={i % 2 ? "#84dfd5" : "#0d2147"}
              fill="none"
              strokeWidth="10"
            />
          ))}
          <rect y="141" width="255" height="34" fill="#0d2147" />
          <text
            x="18"
            y="162"
            fontSize="11"
            fontFamily="monospace"
            fontWeight="bold"
            letterSpacing="1.3"
            fill="white"
          >
            KADIKÖY / SALON 02
          </text>
        </g>
        <path fill="#fffdf6" d="M254 0h114v174H254z" />
        <path
          d="M254 8v158"
          stroke="#584d2a"
          strokeDasharray="4 4"
          opacity=".65"
          strokeWidth="1.5"
        />
        <g
          fill="#0d2147"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="bold"
          textAnchor="middle"
          letterSpacing="1"
        >
          <text x="311" y="27">
            TEK GİRİŞ
          </text>
          <text x="311" y="154" fontSize="13">
            KS · 0148
          </text>
        </g>
        <rect x="266" y="40" width="90" height="90" rx="5" fill="#fffdf6" />
        <g transform="translate(274.25 48.25) scale(3.5)" fill="#0d2147">
          {cells.map(([x, y]) => (
            <rect x={x} y={y} width="1.04" height="1.04" key={y * 21 + x} />
          ))}
          {[
            [0, 0],
            [14, 0],
            [0, 14],
          ].map(([x, y]) => (
            <g key={x + "-" + y} transform={"translate(" + x + " " + y + ")"}>
              <path fillRule="evenodd" d="M0 0h7v7H0zM1 1v5h5V1zm1 1h3v3H2z" />
            </g>
          ))}
        </g>
        {scanning && (
          <g className="beam">
            <rect
              x="259"
              y="36"
              width="104"
              height="10"
              rx="5"
              fill="#0efbd8"
              opacity=".55"
            />
            <path d="M258 41h104" stroke="#006d5b" strokeWidth="3" />
          </g>
        )}
        {done && (
          <g transform="translate(310 85) rotate(-9)">
            <circle r="43" fill="#075746" stroke="#fff" strokeWidth="3" />
            <path
              d="M-22 0l14 14 28-30"
              fill="none"
              stroke="white"
              strokeWidth="8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    </svg>
  );
}
export function Gate({ view }: { view: View }) {
  const open = view === "granted",
    blocked = ["other", "denied", "manual"].includes(view);
  const led = blocked
    ? "#ff866f"
    : open
      ? "#53ffd0"
      : view === "ready" || view === "used"
        ? "#92ceff"
        : "#ffda69";
  return (
    <svg
      className={"gate " + (open ? "open" : "")}
      viewBox="0 0 282 135"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="metal">
          <stop stopColor="#deedff" />
          <stop offset=".22" stopColor="#93b8ed" />
          <stop offset=".78" stopColor="#4e72be" />
          <stop offset="1" stopColor="#274e98" />
        </linearGradient>
        <linearGradient id="glass" x2=".2" y2="1">
          <stop stopColor="#cef4ff" stopOpacity=".64" />
          <stop offset="1" stopColor="#8cc6ff" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <ellipse
        cx="141"
        cy="111"
        rx="130"
        ry="19"
        fill="#081541"
        opacity=".34"
      />
      <path
        d="M85 25 23 130M197 25l62 105M139 16v116"
        stroke="white"
        opacity=".17"
        strokeDasharray="4 8"
      />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(282 0) scale(-1 1)" : undefined}>
          <path d="M46 42 86 9H99L69 43v73l-23-5z" fill="#e7f5ff" />
          <path d="M69 41 99 9v63l-30 44z" fill="#294998" />
          <path d="M42 41h31v75l-31-3z" fill="url(#metal)" />
          <path d="M42 41l38-34h19L73 41z" fill="#d1dfff" />
          <path d="M49 38 65 23h17L70 38z" fill="#0b1f43" />
          <path d="M55 35l10-9h11l-8 9z" fill={led} />
          <path
            d="M45 48h24"
            stroke={led}
            strokeLinecap="round"
            strokeWidth="4"
          />
          <path
            d="M56 65v23"
            stroke="#143373"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g className="wing">
            <path
              d="M80 46h48q10 0 10 10v36q0 7-8 7H80z"
              fill="url(#glass)"
              stroke="#b1d6ff"
              strokeWidth="1.5"
            />
            <path
              d="M85 52h42q5 0 5 5v33"
              fill="none"
              stroke={led}
              strokeWidth="3"
            />
            <path
              d="m90 88 19-27m-9 28 19-27"
              stroke="#fff"
              strokeOpacity=".33"
              strokeWidth="3"
            />
          </g>
        </g>
      ))}
      {open && (
        <path
          className="in"
          d="M141 101V53m-17 18 17-18 17 18"
          fill="none"
          stroke={led}
          strokeLinecap="round"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      )}
      {blocked && (
        <g>
          <circle
            cx="141"
            cy="73"
            r="17"
            fill="#cf3e31"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M134 66l14 14m0-14-14 14"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
