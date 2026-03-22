import { useState } from "react";

const C = {
  bg: "#F0F4F9", card: "#FFFFFF", border: "#DDE3ED",
  blue: "#1A56DB", blueLight: "#EBF0FF", blueMid: "#C7D7FA",
  green: "#0E9F6E", greenLight: "#ECFDF5",
  red: "#E02424", redLight: "#FEF2F2",
  yellow: "#C27803", yellowLight: "#FFFBEB",
  gray1: "#111827", gray2: "#374151", gray3: "#6B7280",
  gray4: "#9CA3AF", gray5: "#F3F4F6", navy: "#1E3A5F",
};

function Sparkline({ data, color, width = 64, height = 28 }) {
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * (height - 6) - 3}`).join(" ");
  const last = pts.split(" ").at(-1).split(",");
  return (
    <svg width={width} height={height}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r={3} fill={color} />
    </svg>
  );
}

function DealBadge({ score, showTooltip, onToggle }) {
  const color = score >= 7.5 ? C.green : score >= 5 ? C.yellow : C.red;
  const bg = score >= 7.5 ? C.greenLight : score >= 5 ? C.yellowLight : C.redLight;
  const label = score >= 7.5 ? "Great deal" : score >= 5 ? "Fair deal" : "Poor value";
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button onClick={onToggle} style={{ background: bg, border: `1.5px solid ${color}`, borderRadius: 8, padding: "4px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{ fontSize: 15, fontWeight: 800, color }}>{score}</span>
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: 0.4 }}>Deal Score</div>
          <div style={{ fontSize: 10, color, fontWeight: 600 }}>{label}</div>
        </div>
        <span style={{ fontSize: 11, color, marginLeft: 2 }}>ⓘ</span>
      </button>
      {showTooltip && (
        <div style={{ position: "absolute", top: "110%", right: 0, background: C.navy, color: "#fff", borderRadius: 10, padding: "12px 14px", width: 240, zIndex: 100, fontSize: 12, lineHeight: 1.6, boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}>
          <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 13 }}>How the Deal Score works</div>
          <div style={{ marginBottom: 8, color: "rgba(255,255,255,0.85)" }}>Scores 1-10 combine three factors:</div>
          <div style={{ marginBottom: 3 }}>📉 Price vs. 30-day average</div>
          <div style={{ marginBottom: 3 }}>📊 Price stability over time</div>
          <div style={{ marginBottom: 10 }}>🧳 What is included in the fare</div>
          <div style={{ display: "flex", gap: 6 }}>
            {[["8-10", "Great", C.green], ["5-7", "Fair", C.yellow], ["1-4", "Poor", C.red]].map(([r, l, c]) => (
              <div key={r} style={{ background: "rgba(255,255,255,0.1)", borderRadius: 6, padding: "3px 8px", fontSize: 10 }}>
                <span style={{ color: c, fontWeight: 700 }}>{r}</span> {l}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 8, fontSize: 10, opacity: 0.6 }}>Tap anywhere to close</div>
        </div>
      )}
    </div>
  );
}

const fareInfo = {
  "Basic Economy": { color: C.red, included: ["Personal item only"], excluded: ["Carry-on bag", "Seat selection", "Changes or refunds"], warning: "Most restrictive — no changes allowed after booking" },
  "Main Cabin": { color: C.blue, included: ["1 carry-on bag", "Personal item", "Seat selection (fee)", "Changes allowed (fee)"], excluded: ["Free checked bag"], warning: null },
  "Blue": { color: C.green, included: ["1 carry-on bag", "1 free checked bag", "Seat selection included", "Free changes"], excluded: [], warning: null },
};

function FareExplainer({ fareType, onClose }) {
  const info = fareInfo[fareType] || fareInfo["Main Cabin"];
  return (
    <div style={{ background: C.blueLight, border: `1.5px solid ${C.blueMid}`, borderRadius: 10, padding: "14px 16px", marginTop: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontWeight: 700, fontSize: 13, color: info.color }}>{fareType} — What is included</span>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, color: C.gray3 }}>x</button>
      </div>
      {info.warning && <div style={{ background: C.redLight, color: C.red, fontSize: 11, fontWeight: 600, padding: "5px 10px", borderRadius: 6, marginBottom: 8 }}>Warning: {info.warning}</div>}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div>{info.included.map(i => <div key={i} style={{ fontSize: 12, color: C.green, marginBottom: 3 }}>Yes: {i}</div>)}</div>
        {info.excluded.length > 0 && <div>{info.excluded.map(e => <div key={e} style={{ fontSize: 12, color: C.red, marginBottom: 3 }}>No: {e}</div>)}</div>}
      </div>
    </div>
  );
}

const flights = [
  { id: 1, airline: "Delta", from: "ATL", to: "JFK", dep: "6:00 AM", arr: "9:05 AM", duration: "3h 05m", stops: "Nonstop", basePrice: 189, totalPrice: 247, fareType: "Main Cabin", trend: "stable", trendLabel: "Stable", priceHistory: [262, 258, 255, 268, 248, 244, 247], avgPrice: 254, dealScore: 8.2, included: ["Carry-on", "Personal item"], notIncluded: ["Checked bag (+$30)", "Seat selection (+$12)"], layoverRisk: false },
  { id: 2, airline: "United", from: "ATL", to: "JFK", dep: "9:30 AM", arr: "1:15 PM", duration: "3h 45m", stops: "1 stop (CLT, 45 min)", basePrice: 142, totalPrice: 198, fareType: "Basic Economy", trend: "volatile", trendLabel: "Volatile", priceHistory: [178, 212, 163, 228, 188, 214, 198], avgPrice: 197, dealScore: 4.1, included: ["Personal item only"], notIncluded: ["Carry-on (+$35)", "Checked bag (+$40)", "No changes allowed"], layoverRisk: true },
  { id: 3, airline: "JetBlue", from: "ATL", to: "JFK", dep: "2:15 PM", arr: "5:20 PM", duration: "3h 05m", stops: "Nonstop", basePrice: 219, totalPrice: 261, fareType: "Blue", trend: "stable", trendLabel: "Stable", priceHistory: [268, 264, 260, 262, 259, 258, 261], avgPrice: 262, dealScore: 7.4, included: ["Carry-on", "1 free checked bag", "Free seat selection", "Free changes"], notIncluded: [], layoverRisk: false },
];

function SearchField({ label, value, onSave }) {
  const [editing, setEditing] = useState(false);
  const [tmp, setTmp] = useState(value);
  if (editing) return (
    <div style={{ flex: 1, minWidth: 90 }}>
      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>{label}</div>
      <input autoFocus value={tmp} onChange={e => setTmp(e.target.value)}
        onBlur={() => { onSave(tmp); setEditing(false); }}
        onKeyDown={e => { if (e.key === "Enter") { onSave(tmp); setEditing(false); } if (e.key === "Escape") { setEditing(false); } }}
        style={{ fontSize: 12, fontWeight: 600, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 6, color: "#fff", padding: "3px 6px", width: "100%", outline: "none" }} />
    </div>
  );
  return (
    <div style={{ flex: 1, minWidth: 90, cursor: "pointer" }} onClick={() => { setTmp(value); setEditing(true); }}>
      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 12, color: "#fff", fontWeight: 600, borderBottom: "1px dashed rgba(255,255,255,0.35)", paddingBottom: 1 }}>{value} ✎</div>
    </div>
  );
}

function MyTrips({ onNewSearch }) {
  return (
    <div style={{ maxWidth: 780, margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ fontWeight: 800, fontSize: 20, color: C.gray1, marginBottom: 4 }}>My Trips</div>
      <div style={{ fontSize: 13, color: C.gray3, marginBottom: 24 }}>Your upcoming and past bookings will appear here.</div>
      <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: 40, textAlign: "center" }}>
        <div style={{ fontSize: 44, marginBottom: 12 }}>🗺️</div>
        <div style={{ fontWeight: 700, fontSize: 16, color: C.gray2, marginBottom: 6 }}>No trips booked yet</div>
        <div style={{ fontSize: 13, color: C.gray3, marginBottom: 20 }}>Book a flight to get started</div>
        <button onClick={onNewSearch} style={{ background: C.blue, color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Search flights</button>
      </div>
    </div>
  );
}

function AlertsPage({ onNewSearch }) {
  const [alerts, setAlerts] = useState([
    { id: 1, route: "ATL to JFK", target: "$220", current: "$247", active: true },
    { id: 2, route: "ATL to LAX", target: "$180", current: "$312", active: false },
  ]);
  return (
    <div style={{ maxWidth: 780, margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ fontWeight: 800, fontSize: 20, color: C.gray1, marginBottom: 4 }}>Price Alerts</div>
      <div style={{ fontSize: 13, color: C.gray3, marginBottom: 24 }}>Get notified when flight prices drop to your target price.</div>
      {alerts.map(a => (
        <div key={a.id} style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "16px 18px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: C.gray1, marginBottom: 4 }}>{a.route}</div>
            <div style={{ fontSize: 12, color: C.gray3 }}>
              Target: <strong style={{ color: C.green }}>{a.target}</strong> · Current price: <strong style={{ color: C.gray2 }}>{a.current}</strong>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: a.active ? C.green : C.gray3, background: a.active ? C.greenLight : C.gray5, padding: "3px 10px", borderRadius: 99 }}>{a.active ? "Active" : "Paused"}</span>
            <button onClick={() => setAlerts(prev => prev.map(x => x.id === a.id ? { ...x, active: !x.active } : x))} style={{ background: C.blueLight, color: C.blue, border: "none", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {a.active ? "Pause" : "Resume"}
            </button>
            <button onClick={() => setAlerts(prev => prev.filter(x => x.id !== a.id))} style={{ background: C.redLight, color: C.red, border: "none", borderRadius: 8, padding: "6px 10px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Remove</button>
          </div>
        </div>
      ))}
      <button onClick={onNewSearch} style={{ marginTop: 8, background: C.blue, color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>+ Set new alert from search</button>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("list");
  const [pinned, setPinned] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [fareOpen, setFareOpen] = useState(null);
  const [tooltipOpen, setTooltipOpen] = useState(null);
  const [sortMode, setSortMode] = useState("Best value");
  const [selected, setSelected] = useState(null);
  const [booked, setBooked] = useState(false);
  const [activeNav, setActiveNav] = useState("Search");
  const [fields, setFields] = useState({ From: "Atlanta (ATL)", To: "New York (JFK)", Depart: "Oct 14", Return: "Oct 21", Passengers: "1 adult" });
  const [searching, setSearching] = useState(false);

  function handleSearch() {
    setSearching(true);
    setView("list");
    setPinned([]);
    setExpanded(null);
    setTimeout(() => setSearching(false), 900);
  }

  const sortedFlights = [...flights].sort((a, b) => {
    if (sortMode === "Lowest price") return a.totalPrice - b.totalPrice;
    if (sortMode === "Fastest") return a.duration.localeCompare(b.duration);
    if (sortMode === "Most flexible") return b.dealScore - a.dealScore;
    const sA = (a.avgPrice - a.totalPrice) + (a.trend === "stable" ? 8 : 0);
    const sB = (b.avgPrice - b.totalPrice) + (b.trend === "stable" ? 8 : 0);
    return sB - sA;
  });

  const pinnedFlights = flights.filter(f => pinned.includes(f.id));
  function togglePin(id) { setPinned(p => p.includes(id) ? p.filter(x => x !== id) : p.length < 3 ? [...p, id] : p); }

  if (booked) {
    const f = flights.find(x => x.id === selected);
    return (
      <div style={{ fontFamily: "system-ui, sans-serif", background: C.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ background: C.card, borderRadius: 16, padding: 32, maxWidth: 420, textAlign: "center", boxShadow: "0 4px 24px rgba(0,0,0,0.1)" }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
          <div style={{ fontWeight: 800, fontSize: 22, color: C.gray1, marginBottom: 6 }}>Booking Confirmed!</div>
          <div style={{ fontSize: 13, color: C.gray3, marginBottom: 20 }}>A confirmation has been sent to your email. No additional charges will appear.</div>
          <div style={{ background: C.greenLight, border: `1.5px solid ${C.green}`, borderRadius: 12, padding: "16px 18px", marginBottom: 20, textAlign: "left" }}>
            {f && [["Flight", "ATL to JFK"], ["Airline", f.airline], ["Departure", f.dep], ["Date", fields.Depart], ["Fare type", f.fareType], ["Total charged", `$${f.totalPrice}`]].map(([l, v], i) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0", borderBottom: i < 5 ? `1px solid ${C.greenLight}` : "none" }}>
                <span style={{ color: C.gray3 }}>{l}</span>
                <span style={{ color: i === 5 ? C.green : C.gray1, fontWeight: i === 5 ? 800 : 600 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setBooked(false); setSelected(null); setActiveNav("My Trips"); }} style={{ flex: 1, background: C.gray5, color: C.gray2, border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>View My Trips</button>
            <button onClick={() => { setBooked(false); setSelected(null); }} style={{ flex: 1, background: C.blue, color: "#fff", border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>New search</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.bg, minHeight: "100vh" }} onClick={() => setTooltipOpen(null)}>

      {/* Nav */}
      <div style={{ background: C.navy, padding: "0 20px", display: "flex", alignItems: "center", borderBottom: `3px solid ${C.blue}` }}>
        <div style={{ padding: "14px 0", marginRight: 24, cursor: "pointer" }} onClick={() => setActiveNav("Search")}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 18 }}>FlightFind</span>
          <span style={{ color: C.blueMid, fontSize: 11, marginLeft: 8 }}>Final Prototype</span>
        </div>
        {["Search", "My Trips", "Alerts"].map(t => (
          <button key={t} onClick={() => setActiveNav(t)} style={{ background: "none", border: "none", color: activeNav === t ? "#fff" : "rgba(255,255,255,0.55)", fontSize: 13, padding: "18px 14px", cursor: "pointer", borderBottom: activeNav === t ? "3px solid #fff" : "3px solid transparent", marginBottom: -3, fontWeight: activeNav === t ? 700 : 400 }}>{t}</button>
        ))}
      </div>

      {/* Search bar */}
      <div style={{ background: C.navy, padding: "0 20px 16px" }}>
        <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: "10px 16px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          {Object.entries(fields).map(([label, value]) => (
            <SearchField key={label} label={label} value={value} onSave={v => setFields(f => ({ ...f, [label]: v }))} />
          ))}
          <button onClick={handleSearch} style={{ background: searching ? "#3b6fd4" : C.blue, color: "#fff", border: "none", borderRadius: 8, padding: "9px 18px", fontWeight: 700, fontSize: 13, cursor: "pointer", minWidth: 75 }}>
            {searching ? "..." : "Search"}
          </button>
        </div>
        {searching && (
          <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 200, height: 3, background: "rgba(255,255,255,0.1)", borderRadius: 99 }}>
              <div style={{ height: "100%", width: "65%", background: C.blue, borderRadius: 99 }} />
            </div>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Searching flights...</span>
          </div>
        )}
      </div>

      {activeNav === "My Trips" && <MyTrips onNewSearch={() => setActiveNav("Search")} />}
      {activeNav === "Alerts" && <AlertsPage onNewSearch={() => setActiveNav("Search")} />}

      {activeNav === "Search" && (
        <div style={{ maxWidth: 780, margin: "0 auto", padding: "20px 16px" }}>

          <div style={{ background: C.greenLight, border: `1.5px solid ${C.green}`, borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ color: C.green, fontWeight: 700, fontSize: 16 }}>✓</span>
            <span style={{ fontWeight: 700, fontSize: 13, color: C.green }}>All prices are fully loaded </span>
            <span style={{ fontSize: 12, color: C.green }}>— taxes, carrier fees, and carry-on included. No surprises at checkout.</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Best value", "Lowest price", "Fastest", "Most flexible"].map(s => (
                <button key={s} onClick={() => setSortMode(s)} style={{ padding: "6px 12px", borderRadius: 99, fontSize: 12, fontWeight: 600, border: `1.5px solid ${sortMode === s ? C.blue : C.border}`, background: sortMode === s ? C.blue : C.card, color: sortMode === s ? "#fff" : C.gray2, cursor: "pointer" }}>{s}</button>
              ))}
            </div>
            {pinned.length > 0 && (
              <button onClick={() => setView(v => v === "compare" ? "list" : "compare")} style={{ padding: "7px 14px", borderRadius: 8, fontSize: 12, fontWeight: 700, border: `1.5px solid ${C.blue}`, background: view === "compare" ? C.blue : C.card, color: view === "compare" ? "#fff" : C.blue, cursor: "pointer" }}>
                {view === "compare" ? "Back to list" : `Compare ${pinned.length} flight${pinned.length > 1 ? "s" : ""}`}
              </button>
            )}
          </div>

          {view === "list" && pinned.length === 0 && (
            <div style={{ fontSize: 12, color: C.gray3, marginBottom: 12, padding: "8px 12px", background: C.card, borderRadius: 8, border: `1px solid ${C.border}` }}>
              Tip: Pin up to 3 flights using the button on each card, then compare them side by side
            </div>
          )}

          {view === "list" && sortedFlights.map(f => {
            const isExp = expanded === f.id;
            const isPinned = pinned.includes(f.id);
            const trendColor = f.trend === "stable" ? C.green : C.red;
            const savings = f.avgPrice - f.totalPrice;
            return (
              <div key={f.id} onClick={e => e.stopPropagation()} style={{ background: C.card, border: `1.5px solid ${isPinned ? C.blue : C.border}`, borderRadius: 14, marginBottom: 12, overflow: "hidden", boxShadow: isPinned ? `0 0 0 3px ${C.blueLight}` : "0 1px 4px rgba(0,0,0,0.05)" }}>
                {f.layoverRisk && (
                  <div style={{ background: "#FEF3C7", borderBottom: "1px solid #FCD34D", padding: "7px 16px", display: "flex", gap: 8, alignItems: "center" }}>
                    <span>⚠️</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.yellow }}>Short layover (45 min) — you may miss your connection if the first flight is delayed</span>
                  </div>
                )}
                <div style={{ padding: "16px 18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 800, fontSize: 15, color: C.gray1 }}>{f.airline}</span>
                        <span style={{ background: C.gray5, color: C.gray2, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 99 }}>{f.fareType}</span>
                        <button onClick={() => setFareOpen(fareOpen === f.id ? null : f.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, color: C.blue, fontWeight: 600, padding: 0, textDecoration: "underline" }}>
                          What is included?
                        </button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div>
                          <div style={{ fontSize: 24, fontWeight: 800, color: C.gray1, lineHeight: 1 }}>{f.dep}</div>
                          <div style={{ fontSize: 11, color: C.gray3 }}>{f.from}</div>
                        </div>
                        <div style={{ flex: 1, textAlign: "center" }}>
                          <div style={{ fontSize: 11, color: C.gray4, marginBottom: 4 }}>{f.duration}</div>
                          <div style={{ height: 1, background: C.border, position: "relative" }}>
                            <span style={{ position: "absolute", left: "50%", top: -7, transform: "translateX(-50%)", fontSize: 12 }}>--</span>
                          </div>
                          <div style={{ fontSize: 11, marginTop: 4, fontWeight: 600, color: f.stops === "Nonstop" ? C.green : C.yellow }}>{f.stops}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: 24, fontWeight: 800, color: C.gray1, lineHeight: 1 }}>{f.arr}</div>
                          <div style={{ fontSize: 11, color: C.gray3 }}>{f.to}</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right", minWidth: 165 }}>
                      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
                        <DealBadge score={f.dealScore} showTooltip={tooltipOpen === f.id} onToggle={e => { e.stopPropagation(); setTooltipOpen(tooltipOpen === f.id ? null : f.id); }} />
                      </div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: C.gray1, lineHeight: 1 }}>${f.totalPrice}</div>
                      <div style={{ fontSize: 11, color: C.gray3, marginBottom: 6 }}>all-in per person</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, marginBottom: 4 }}>
                        <Sparkline data={f.priceHistory} color={trendColor} />
                        <span style={{ fontSize: 10, color: trendColor, fontWeight: 700 }}>{f.trendLabel}</span>
                      </div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: savings > 0 ? C.green : C.red, marginBottom: 10 }}>
                        {savings > 0 ? `$${savings} below 30-day avg` : `$${Math.abs(savings)} above 30-day avg`}
                      </div>
                      <button onClick={() => { setSelected(f.id); setBooked(true); }} style={{ width: "100%", background: C.blue, color: "#fff", border: "none", borderRadius: 8, padding: "10px 0", fontWeight: 700, fontSize: 13, cursor: "pointer", marginBottom: 6 }}>
                        Select Flight
                      </button>
                      <button onClick={() => togglePin(f.id)} style={{ width: "100%", background: isPinned ? C.blueLight : C.card, color: C.blue, border: `1.5px solid ${C.blueMid}`, borderRadius: 8, padding: "7px 0", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>
                        {isPinned ? "Pinned for comparison" : "Pin to compare"}
                      </button>
                    </div>
                  </div>
                  {fareOpen === f.id && <FareExplainer fareType={f.fareType} onClose={() => setFareOpen(null)} />}
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}`, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                    {f.included.map(i => <span key={i} style={{ fontSize: 11, color: C.green }}>Yes: {i}</span>)}
                    {f.notIncluded.map(i => <span key={i} style={{ fontSize: 11, color: C.red }}>No: {i}</span>)}
                    <button onClick={() => setExpanded(isExp ? null : f.id)} style={{ marginLeft: "auto", fontSize: 11, color: C.blue, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
                      {isExp ? "Hide breakdown" : "Full price breakdown"}
                    </button>
                  </div>
                  {isExp && (
                    <div style={{ marginTop: 10, background: C.blueLight, borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: C.blue, marginBottom: 8 }}>Full Price Breakdown</div>
                      {[["Base fare", `$${f.basePrice}`], ["Taxes and carrier fees", "$38"], ["Standard carry-on", "$20"], ["Total", `$${f.totalPrice}`]].map(([l, v], i) => (
                        <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0", borderTop: i === 3 ? `1px solid ${C.blueMid}` : "none", marginTop: i === 3 ? 4 : 0, fontWeight: i === 3 ? 700 : 400, color: i === 3 ? C.gray1 : C.gray2 }}>
                          <span>{l}</span><span>{v}</span>
                        </div>
                      ))}
                      <div style={{ fontSize: 11, color: C.gray3, marginTop: 8 }}>30-day average for this route: ${f.avgPrice}</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {view === "compare" && (
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: C.gray1, marginBottom: 4 }}>Side-by-side comparison</div>
              <div style={{ fontSize: 13, color: C.gray3, marginBottom: 16 }}>All prices fully loaded. No hidden fees at checkout.</div>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(pinnedFlights.length, 3)}, 1fr)`, gap: 12 }}>
                {pinnedFlights.map(f => {
                  const trendColor = f.trend === "stable" ? C.green : C.red;
                  const savings = f.avgPrice - f.totalPrice;
                  return (
                    <div key={f.id} style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 14, overflow: "hidden" }}>
                      <div style={{ background: f.dealScore >= 7.5 ? C.greenLight : f.dealScore >= 5 ? C.yellowLight : C.redLight, padding: "14px 16px", borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                          <div>
                            <div style={{ fontWeight: 800, fontSize: 15, color: C.gray1 }}>{f.airline}</div>
                            <div style={{ fontSize: 11, color: C.gray3 }}>{f.fareType}</div>
                          </div>
                          <DealBadge score={f.dealScore} showTooltip={tooltipOpen === `c${f.id}`} onToggle={e => { e.stopPropagation(); setTooltipOpen(tooltipOpen === `c${f.id}` ? null : `c${f.id}`); }} />
                        </div>
                        {f.layoverRisk && <div style={{ background: "#FEF3C7", border: "1px solid #FCD34D", borderRadius: 6, padding: "4px 8px", fontSize: 11, fontWeight: 600, color: C.yellow }}>Warning: Short layover — risky connection</div>}
                      </div>
                      <div style={{ padding: "14px 16px" }}>
                        <div style={{ textAlign: "center", marginBottom: 12 }}>
                          <div style={{ fontSize: 18, fontWeight: 800, color: C.gray1 }}>{f.dep} to {f.arr}</div>
                          <div style={{ fontSize: 12, color: C.gray3 }}>{f.duration} · <span style={{ color: f.stops === "Nonstop" ? C.green : C.yellow, fontWeight: 600 }}>{f.stops}</span></div>
                        </div>
                        <div style={{ textAlign: "center", paddingBottom: 12, borderBottom: `1px solid ${C.border}`, marginBottom: 12 }}>
                          <div style={{ fontSize: 26, fontWeight: 800, color: C.gray1 }}>${f.totalPrice}</div>
                          <div style={{ fontSize: 11, color: C.gray3, marginBottom: 6 }}>all-in · 30-day avg: ${f.avgPrice}</div>
                          <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
                            <Sparkline data={f.priceHistory} color={trendColor} width={72} />
                          </div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: savings > 0 ? C.green : C.red }}>
                            {savings > 0 ? `$${savings} below avg` : `$${Math.abs(savings)} above avg`}
                          </div>
                        </div>
                        <div style={{ marginBottom: 12 }}>
                          {f.included.map(i => <div key={i} style={{ fontSize: 12, color: C.green, marginBottom: 3 }}>Yes: {i}</div>)}
                          {f.notIncluded.map(i => <div key={i} style={{ fontSize: 12, color: C.red, marginBottom: 3 }}>No: {i}</div>)}
                        </div>
                        <button onClick={() => setFareOpen(fareOpen === `c${f.id}` ? null : `c${f.id}`)} style={{ width: "100%", background: C.gray5, color: C.blue, border: "none", borderRadius: 6, padding: "7px 0", fontSize: 12, fontWeight: 600, cursor: "pointer", marginBottom: 8 }}>
                          {fareOpen === `c${f.id}` ? "Hide fare details" : "What does this fare include?"}
                        </button>
                        {fareOpen === `c${f.id}` && <FareExplainer fareType={f.fareType} onClose={() => setFareOpen(null)} />}
                        <button onClick={() => { setSelected(f.id); setBooked(true); }} style={{ width: "100%", background: C.blue, color: "#fff", border: "none", borderRadius: 8, padding: "10px 0", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                          Select this flight
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {pinnedFlights.length < 3 && flights.filter(f => !pinned.includes(f.id)).length > 0 && (
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 12, color: C.gray3, marginBottom: 8 }}>Add another flight to compare:</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {flights.filter(f => !pinned.includes(f.id)).map(f => (
                      <button key={f.id} onClick={() => togglePin(f.id)} style={{ padding: "7px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, border: `1.5px solid ${C.border}`, background: C.card, color: C.gray2, cursor: "pointer" }}>
                        Add {f.airline} {f.dep}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
