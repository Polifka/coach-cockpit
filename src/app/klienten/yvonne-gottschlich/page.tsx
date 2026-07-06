"use client";

import React, { useState } from "react";
import Link from "next/link";

interface CheckInItem {
  id: string;
  label: string;
  value: string | number;
  category: "status" | "text";
}

const checkInTimeline: CheckInItem[] = [
  {
    id: "befinden",
    label: "Allgemeines Befinden",
    value: "4 (Gut)",
    category: "status",
  },
  {
    id: "zufriedenheit",
    label: "Zufriedenheit mit Training",
    value: "4 (Gut)",
    category: "status",
  },
  {
    id: "uebungen",
    label: "Aktuelle Übungen",
    value: "Gelenkhygiene täglich! Tut gut und bringt mich weiter. Unregelmäßig Aufgaben aus den letzten Einheiten, die immernoch nicht richtig gut sind. Dazu einzelne Übungen aus dem dienstags zoom Training, die gut tun! zB weiter und länger hängen an der Stange, Füße und Hüfte 1x Woche ausgiebig das aktuelle Training",
    category: "text",
  },
  {
    id: "schmerzen",
    label: "Schmerzen / Probleme",
    value: "die Linke Hüfte macht nach wie vor große Probleme, statt dehen hab ich jetzt die Triggerpunkte im Training und arbeite mich dort rein Ich fühle mich gut, stark und beweglich, habe aber weiterhin Probleme in der Statik vom linken Knie, linke Hüfte, unterer Rücken..... Zuletzt war wegen der Hitze auch nicht an viel Training zu denken. Schmerzfrei in der linken Achillessehene wird ganz langsam besser",
    category: "text",
  },
  {
    id: "fortschritte",
    label: "Erreichte Fortschritte",
    value: "Ich fühle mich gut, stark und beweglich, Schmerzfrei in der linken Achillessehene wird ganz langsam besser",
    category: "text",
  },
  {
    id: "fokus",
    label: "Fokus / Ziele nächste Wochen",
    value: "Schmerzfrei linkes Knie/Hüfte noch mehr Beweglichkeit in den Ketten",
    category: "text",
  },
  {
    id: "schwergetan",
    label: "Womit schwergetan",
    value: "- mit der Hitze ist Training kaum möglich, es zehrt zeit für ein ausgiebiges Training finden",
    category: "text",
  },
  {
    id: "input",
    label: "Unterstützung / Input",
    value: "Danke, ich habe viel Input und schätze das auch sehr",
    category: "text",
  },
];

// Highlight words function
function shouldHighlight(text: string): boolean {
  const keywords = ["hüfte", "knie", "probleme", "schmerz"];
  const lower = text.toLowerCase();
  return keywords.some((word) => lower.includes(word));
}

export default function ClientProfile() {
  const [hoveredKksIndex, setHoveredKksIndex] = useState<number | null>(null);
  const [hoveredWellIndex, setHoveredWellIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [clientData, setClientData] = useState<{
    kunde: { name: string; coach: string; start: string; kks: number };
    checkins: any[];
    testings: any[];
  } | null>(null);

  React.useEffect(() => {
    fetch("/api/klienten/Yvonne%20Gottschlich")
      .then((res) => res.json())
      .then((data) => {
        setClientData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error loading client details:", err);
        setIsLoading(false);
      });
  }, []);

  // Compute KKS Data points for SVG dynamically from database values
  const kksData = React.useMemo(() => {
    if (!clientData?.testings || clientData.testings.length === 0) {
      return [
        { date: "15.01.26", score: 58, x: 50, y: 150 },
        { date: "12.03.26", score: 64, x: 175, y: 120 },
        { date: "10.05.26", score: 72, x: 300, y: 80 },
      ];
    }
    return clientData.testings.map((t: any, idx: number) => {
      const x = 50 + (idx * 250) / Math.max(1, clientData.testings.length - 1);
      // Map score 0-100 to y coordinate 160-40
      const y = 160 - ((t.score - 0) * 120) / 100;
      const dateParts = t.date.split("-");
      const formattedDate =
        dateParts.length === 3
          ? `${dateParts[2]}.${dateParts[1]}.${dateParts[0].substring(2)}`
          : t.date;
      return { date: formattedDate, score: t.score, x, y };
    });
  }, [clientData]);

  // Compute Wellbeing & Satisfaction historical data
  const wellData = React.useMemo(() => {
    if (!clientData?.checkins || clientData.checkins.length === 0) {
      return [
        { date: "01.06", befinden: 3, zufriedenheit: 3, x: 50, yB: 120, yZ: 120 },
        { date: "10.06", befinden: 4, zufriedenheit: 3, x: 133, yB: 80, yZ: 120 },
        { date: "20.06", befinden: 3, zufriedenheit: 4, x: 216, yB: 120, yZ: 80 },
        { date: "30.06", befinden: 4, zufriedenheit: 4, x: 300, yB: 80, yZ: 80 },
      ];
    }
    const sorted = [...clientData.checkins].reverse();
    return sorted.map((c: any, idx: number) => {
      const x = 50 + (idx * 250) / Math.max(1, sorted.length - 1);
      // Map scale 1-5 to y coordinate 160-40
      const yB = 160 - ((c.befinden - 1) * 120) / 4;
      const yZ = 160 - ((c.zufriedenheit - 1) * 120) / 4;
      const dateParts = c.date.split(" ")[0].split("-");
      const label =
        dateParts.length === 3 ? `${dateParts[2]}.${dateParts[1]}` : c.date.substring(5, 10);
      return {
        date: label,
        befinden: c.befinden,
        zufriedenheit: c.zufriedenheit,
        x,
        yB,
        yZ,
      };
    });
  }, [clientData]);

  // Prepare check-in timeline responses
  const currentCheckinItems = React.useMemo(() => {
    if (!clientData?.checkins || clientData.checkins.length === 0) {
      return [];
    }
    const c = clientData.checkins[0]; // latest check-in
    return [
      {
        id: "befinden",
        label: "Allgemeines Befinden",
        value: `${c.befinden} (Gut)`,
        category: "status",
      },
      {
        id: "zufriedenheit",
        label: "Zufriedenheit mit Training",
        value: `${c.zufriedenheit} (Gut)`,
        category: "status",
      },
      { id: "uebungen", label: "Aktuelle Übungen", value: c.uebungen, category: "text" },
      { id: "schmerzen", label: "Schmerzen / Probleme", value: c.schmerzen, category: "text" },
      { id: "fortschritte", label: "Erreichte Fortschritte", value: c.fortschritte, category: "text" },
      { id: "fokus", label: "Fokus / Ziele nächste Wochen", value: c.fokus, category: "text" },
      { id: "schwergetan", label: "Womit schwergetan", value: c.struggle, category: "text" },
      { id: "input", label: "Unterstützung / Input", value: c.support, category: "text" },
    ];
  }, [clientData]);

  return (
    <div className="min-h-screen bg-surface flex text-on-surface">
      {/* Sidebar - Consistent with Dashboard */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-surface-container-lowest border-r border-outline-variant flex flex-col py-stack-lg z-50 hidden lg:flex">
        <div className="px-gutter mb-stack-lg">
          <h1 className="font-sans text-[28px] leading-8 font-bold text-primary tracking-tight">Coach-Cockpit</h1>
          <p className="text-secondary text-sm font-medium mt-0.5">Performance Labs</p>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Link
            href="/"
            className="flex items-center px-4 py-3 rounded-lg text-secondary hover:bg-surface-container-low transition-colors duration-200"
          >
            <span className="material-symbols-outlined mr-3">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </Link>
          <Link
            href="/"
            className="flex items-center px-4 py-3 rounded-lg text-primary font-semibold bg-secondary-container/30 transition-colors duration-200"
          >
            <span className="material-symbols-outlined mr-3">group</span>
            <span className="text-sm font-medium">Klienten</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-[280px] flex flex-col min-h-screen">
        <header className="h-16 bg-surface border-b border-outline-variant flex items-center px-6 lg:px-gutter z-30 sticky top-0">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Zurück zur Übersicht
          </Link>
        </header>

        {isLoading ? (
          <main className="flex-1 p-6 lg:p-gutter max-w-container-max mx-auto w-full flex items-center justify-center">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 bg-primary rounded-full animate-bounce"></span>
              <span className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-sm font-semibold text-secondary">Profil wird geladen...</span>
            </div>
          </main>
        ) : (
          <main className="flex-1 p-6 lg:p-gutter max-w-container-max mx-auto w-full space-y-8">
            {/* Upper Section: Stammdaten & KPIs */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">
              {/* Stammdaten */}
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
                <img
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                  alt={clientData?.kunde?.name || "Yvonne Gottschlich"}
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiH3eBHYnHKvM66eHmyOhgQMWP_NiXkhoRpgUi6sTlJPC5IoMLwCkNY0e7sWe5DrvY0EXz5CVPTj85-1q83uBhDK0GTqhUG7R6dB5zsZI7-YIGK41hY-DZ3oh7osMx8I4npU1cg0kYRsu56jwXl6KY3LW83k8HHkNrNXEMKrOvUm0TsW2fsVVWGgRol1y4RlEdQlFfX2ovJEZgOR4w1mwYJMfPFvz005UDnU5BcpasZrIsEoxkqSS_-Q"
                />
                <div>
                  <h2 className="text-xl font-bold text-on-surface">
                    {clientData?.kunde?.name || "Yvonne Gottschlich"}
                  </h2>
                  <p className="text-xs text-secondary font-medium">
                    Coaching-Start:{" "}
                    {clientData?.kunde?.start
                      ? new Date(clientData.kunde.start).toLocaleDateString("de-DE", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "15. Januar 2026"}
                  </p>
                  <p className="text-xs text-secondary font-medium mt-1">
                    Coach:{" "}
                    <span className="text-on-surface font-semibold">
                      {clientData?.kunde?.coach || "Silvester Neidhardt"}
                    </span>
                  </p>
                </div>
              </div>

              {/* KPI 1: KKS-Score */}
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <p className="text-secondary text-xs font-semibold uppercase tracking-wider">Aktueller KKS-Score</p>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="text-3xl lg:text-4xl font-bold text-primary font-mono">
                    {clientData?.kunde?.kks || 72}
                  </span>
                  <span className="text-emerald-600 text-sm font-semibold flex items-center">
                    <span className="material-symbols-outlined text-sm mr-0.5">arrow_upward</span>
                    Steigend
                  </span>
                </div>
              </div>

              {/* KPI 2: Nächstes Screening */}
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <p className="text-secondary text-xs font-semibold uppercase tracking-wider">Nächstes Screening</p>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
                    <span className="material-symbols-outlined text-base">warning</span>
                    8-Wochen-Zyklus: Screening fällig am 10.07.2026
                  </span>
                </div>
              </div>
            </div>

            {/* Middle Section: Visualisierungen */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
              {/* Chart 1: KKS-Historie */}
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-on-surface">KKS-Historie</h3>
                  <p className="text-xs text-secondary">Verlauf des Körper-Kompetenz-Scores</p>
                </div>
                <div className="relative h-60 w-full flex items-center justify-center">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 350 200">
                    {/* Grid Lines */}
                    <line x1="40" y1="40" x2="330" y2="40" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="80" x2="330" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="120" x2="330" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="160" x2="330" y2="160" stroke="#e2e8f0" strokeWidth="1" />

                    {/* Left Axis Labels (Score) */}
                    <text x="30" y="44" fill="#94a3b8" fontSize="10" textAnchor="end">100</text>
                    <text x="30" y="84" fill="#94a3b8" fontSize="10" textAnchor="end">75</text>
                    <text x="30" y="124" fill="#94a3b8" fontSize="10" textAnchor="end">50</text>
                    <text x="30" y="164" fill="#94a3b8" fontSize="10" textAnchor="end">25</text>

                    {/* Area Gradient Fill */}
                    {kksData.length > 1 && (
                      <path
                        d={`M ${kksData[0].x} 160 L ${kksData
                          .map((d) => `${d.x} ${d.y}`)
                          .join(" L ")} L ${kksData[kksData.length - 1].x} 160 Z`}
                        fill="url(#kksGradient)"
                        opacity="0.1"
                      />
                    )}
                    <defs>
                      <linearGradient id="kksGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#004ac6" />
                        <stop offset="100%" stopColor="#004ac6" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Trend Line */}
                    {kksData.length > 1 && (
                      <path
                        d={`M ${kksData.map((d) => `${d.x} ${d.y}`).join(" L ")}`}
                        fill="none"
                        stroke="#004ac6"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {/* Data Points */}
                    {kksData.map((d, i) => (
                      <g
                        key={i}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredKksIndex(i)}
                        onMouseLeave={() => setHoveredKksIndex(null)}
                      >
                        <circle
                          cx={d.x}
                          cy={d.y}
                          r={hoveredKksIndex === i ? "6" : "4"}
                          fill="#004ac6"
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="transition-all"
                        />
                      </g>
                    ))}

                    {/* X Axis Labels (Dates) */}
                    {kksData.map((d, i) => (
                      <text
                        key={i}
                        x={d.x}
                        y="180"
                        fill="#64748b"
                        fontSize="9"
                        fontWeight="600"
                        textAnchor="middle"
                      >
                        {d.date}
                      </text>
                    ))}
                  </svg>

                  {/* Tooltip Overlay */}
                  {hoveredKksIndex !== null && kksData[hoveredKksIndex] && (
                    <div
                      className="absolute bg-on-surface text-inverse-on-surface text-xs rounded px-2.5 py-1.5 shadow-lg pointer-events-none transition-opacity duration-150"
                      style={{
                        left: `${kksData[hoveredKksIndex].x * 1.1 + 10}px`,
                        top: `${kksData[hoveredKksIndex].y * 0.9 - 10}px`,
                      }}
                    >
                      <p className="font-bold">KKS: {kksData[hoveredKksIndex].score}</p>
                      <p className="text-[10px] text-slate-300">{kksData[hoveredKksIndex].date}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Chart 2: Wellness Trend */}
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-on-surface">Wöchentlicher Befindlichkeits-Trend</h3>
                    <p className="text-xs text-secondary">Verlauf von Befinden & Zufriedenheit (Skala 1-5)</p>
                  </div>
                  {/* Legends */}
                  <div className="flex gap-3 text-[10px] font-semibold">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block"></span>
                      Befinden
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full inline-block"></span>
                      Zufriedenheit
                    </span>
                  </div>
                </div>
                <div className="relative h-60 w-full flex items-center justify-center">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 350 200">
                    {/* Grid Lines */}
                    <line x1="40" y1="40" x2="330" y2="40" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="80" x2="330" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="120" x2="330" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="160" x2="330" y2="160" stroke="#e2e8f0" strokeWidth="1" />

                    {/* Left Axis Labels (Scale 1-5) */}
                    <text x="30" y="44" fill="#94a3b8" fontSize="10" textAnchor="end">5 (Sehr gut)</text>
                    <text x="30" y="84" fill="#94a3b8" fontSize="10" textAnchor="end">4 (Gut)</text>
                    <text x="30" y="124" fill="#94a3b8" fontSize="10" textAnchor="end">3 (Neutral)</text>
                    <text x="30" y="164" fill="#94a3b8" fontSize="10" textAnchor="end">2 (Schlecht)</text>

                    {/* Trend Line 1: Befinden */}
                    {wellData.length > 1 && (
                      <path
                        d={`M ${wellData.map((d) => `${d.x} ${d.yB}`).join(" L ")}`}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Trend Line 2: Zufriedenheit */}
                    {wellData.length > 1 && (
                      <path
                        d={`M ${wellData.map((d) => `${d.x} ${d.yZ}`).join(" L ")}`}
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Data Points Befinden */}
                    {wellData.map((d, i) => (
                      <circle
                        key={`b-${i}`}
                        cx={d.x}
                        cy={d.yB}
                        r="3.5"
                        fill="#10b981"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        className="cursor-pointer hover:r-5 transition-all"
                        onMouseEnter={() => setHoveredWellIndex(i)}
                        onMouseLeave={() => setHoveredWellIndex(null)}
                      />
                    ))}

                    {/* Data Points Zufriedenheit */}
                    {wellData.map((d, i) => (
                      <circle
                        key={`z-${i}`}
                        cx={d.x}
                        cy={d.yZ}
                        r="3.5"
                        fill="#6366f1"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        className="cursor-pointer hover:r-5 transition-all"
                        onMouseEnter={() => setHoveredWellIndex(i)}
                        onMouseLeave={() => setHoveredWellIndex(null)}
                      />
                    ))}

                    {/* X Axis Labels */}
                    {wellData.map((d, i) => (
                      <text
                        key={i}
                        x={d.x}
                        y="180"
                        fill="#64748b"
                        fontSize="9"
                        fontWeight="600"
                        textAnchor="middle"
                      >
                        {d.date}
                      </text>
                    ))}
                  </svg>

                  {/* Tooltip Overlay */}
                  {hoveredWellIndex !== null && wellData[hoveredWellIndex] && (
                    <div
                      className="absolute bg-on-surface text-inverse-on-surface text-xs rounded px-2.5 py-1.5 shadow-lg pointer-events-none transition-opacity duration-150"
                      style={{
                        left: `${wellData[hoveredWellIndex].x * 1.1 + 10}px`,
                        top: `${Math.min(wellData[hoveredWellIndex].yB, wellData[hoveredWellIndex].yZ) * 0.9 - 10}px`,
                      }}
                    >
                      <p className="font-semibold text-[10px] text-slate-300">
                        Datum: {wellData[hoveredWellIndex].date}
                      </p>
                      <p className="text-emerald-400">Befinden: {wellData[hoveredWellIndex].befinden}/5</p>
                      <p className="text-indigo-400">Zufriedenheit: {wellData[hoveredWellIndex].zufriedenheit}/5</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Lower Section: Chronologische Timeline */}
            <div className="bg-surface-container-lowest p-6 lg:p-8 rounded-xl border border-slate-100 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-bold text-on-surface">
                  Letzter Check-in (
                  {clientData?.checkins?.[0]?.date
                    ? new Date(clientData.checkins[0].date.replace(" ", "T")).toLocaleDateString(
                        "de-DE",
                        { day: "2-digit", month: "2-digit", year: "numeric" }
                      )
                    : "30.06.2026"}
                  )
                </h3>
                <p className="text-xs text-secondary mt-0.5 font-medium">
                  Chronologisches Feedback und Antworten aus dem Fragebogen (Check-in-ID:{" "}
                  {clientData?.checkins?.[0]?.id || "1042"})
                </p>
              </div>

              <div className="relative border-l border-slate-200 ml-4 pl-6 space-y-6">
                {currentCheckinItems.map((item) => {
                  const textVal = String(item.value);
                  const highlight = item.category === "text" && shouldHighlight(textVal);

                  return (
                    <div key={item.id} className="relative">
                      {/* Timeline Node Icon */}
                      <span className="absolute -left-[35px] top-1.5 w-[18px] h-[18px] rounded-full bg-surface-container-lowest border-2 border-primary flex items-center justify-center">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      </span>

                      {/* Question Card */}
                      <div
                        className={`p-4 rounded-xl border transition-all duration-200 ${
                          highlight
                            ? "bg-red-50/50 border-red-200 shadow-sm"
                            : "bg-surface-container-low/20 border-slate-100"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-secondary uppercase tracking-wider">
                            {item.label}
                          </span>
                          {highlight && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-100">
                              <span className="material-symbols-outlined text-xs">warning</span>
                              Hilfebedarf erkannt
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-sm mt-2 leading-relaxed whitespace-pre-line ${
                            highlight ? "text-red-950 font-medium" : "text-on-surface-variant"
                          }`}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
