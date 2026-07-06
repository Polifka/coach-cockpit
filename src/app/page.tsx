"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

interface Athlete {
  id: string;
  name: string;
  discipline: string;
  lastCheckInDate: string;
  lastCheckInTime: string;
  kks: number;
  trend: "up" | "down" | "stable";
  trendValue?: string;
  alarmText: string;
  alarmType: "alarm-red" | "none";
  avatar: string;
  details: {
    age: number;
    weight: string;
    height: string;
    heartRate: string;
    sleep: string;
    notes: string;
  };
}

const initialAthletes: Athlete[] = [
  {
    id: "1",
    name: "Yvonne Gottschlich",
    discipline: "Triathlon / Pro Athlete",
    lastCheckInDate: "Jun 30, 2026",
    lastCheckInTime: "05:28 PM",
    kks: 72.0,
    trend: "stable",
    trendValue: "Stable",
    alarmText: "Alarm: Schmerzmeldung",
    alarmType: "alarm-red",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiH3eBHYnHKvM66eHmyOhgQMWP_NiXkhoRpgUi6sTlJPC5IoMLwCkNY0e7sWe5DrvY0EXz5CVPTj85-1q83uBhDK0GTqhUG7R6dB5zsZI7-YIGK41hY-DZ3oh7osMx8I4npU1cg0kYRsu56jwXl6KY3LW83k8HHkNrNXEMKrOvUm0TsW2fsVVWGgRol1y4RlEdQlFfX2ovJEZgOR4w1mwYJMfPFvz005UDnU5BcpasZrIsEoxkqSS_-Q",
    details: {
      age: 29,
      weight: "61 kg",
      height: "172 cm",
      heartRate: "54 bpm",
      sleep: "7.8 hrs",
      notes: "die Linke Hüfte macht nach wie vor große Probleme, statt dehen hab ich jetzt die Triggerpunkte im Training und arbeite mich dort rein Ich fühle mich gut, stark und beweglich, habe aber weiterhin Probleme in der Statik vom linken Knie, linke Hüfte, unterer Rücken..... Zuletzt war wegen der Hitze auch nicht an viel Training zu denken. Schmerzfrei in der linken Achillessehene wird ganz langsam besser"
    }
  },
  {
    id: "2",
    name: "Alexander Vance",
    discipline: "Pro Marathoner",
    lastCheckInDate: "Oct 24, 2023",
    lastCheckInTime: "08:15 AM",
    kks: 62.4,
    trend: "down",
    trendValue: "12%",
    alarmText: "Alarm: Befinden sinkend",
    alarmType: "alarm-red",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGbEGRHdoyStGQPHZfucAJA2XcvucN7AbBhSpYWMH0eGACGjrkJFuo4OkhonpXoF_fZFIn5rJAOO8Rfg2DatlQ78tsMpw7KrxABx6OAZ-pWmdXrV7k9EXX9xQyYUoqKF2UegitSrIChZEE81rrigAKfdIPHOBmqdxsKG6D_ih0YUGm02oNny7ND48rEbcSHTun6KIKrk_LXo_74oql9YmR954kTBjd0htT0yNwX2Cg0V7_6wiHapSwwg",
    details: {
      age: 28,
      weight: "68 kg",
      height: "180 cm",
      heartRate: "48 bpm",
      sleep: "6.2 hrs",
      notes: "Schlafqualität war in den letzten drei Nächten ungenügend. Fühlt sich erschöpft und klagt über muskuläre Übermüdung."
    }
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    discipline: "Hyrox Elite",
    lastCheckInDate: "Oct 26, 2023",
    lastCheckInTime: "06:30 AM",
    kks: 89.1,
    trend: "up",
    trendValue: "4.2%",
    alarmText: "Kein Alarm",
    alarmType: "none",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgXOIXWR8Gi9FZj9I-DWkUg_Fm2uYJcYqkko-le9uXlBIihH-nJGo-vG8IufesxQ8YvagEQo_WiMRdySmfUQME9w1fu_8t2yFx5vddx6qi9s5zBE0pEXEUFYSgEMi1aakOMHriP72GddbNBGIM2QtDswnT5IcqLMMWlJ7cj9ibEvc4YXRIJNSSs9_t6UjwC6jpiheDsdokGKK1pA1C03pDj5k4QISLZgys3O74hLpdSQGeM1sCSEh_ew",
    details: {
      age: 26,
      weight: "64 kg",
      height: "168 cm",
      heartRate: "50 bpm",
      sleep: "8.5 hrs",
      notes: "Hervorragende Formwerte. Regeneration verläuft optimal. Bereit für die nächste wettkampfspezifische Belastungseinheit."
    }
  }
];

export default function Dashboard() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "klienten">("dashboard");
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [filterType, setFilterType] = useState<"all" | "alarms" | "none">("all");
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    fetch("/api/klienten")
      .then((res) => res.json())
      .then((data) => {
        setAthletes(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error loading clients:", err);
        setIsLoading(false);
      });
  }, []);

  const filteredAthletes = useMemo(() => {
    return athletes.filter((athlete) => {
      const matchesSearch =
        athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        athlete.discipline.toLowerCase().includes(searchTerm.toLowerCase());

      if (filterType === "alarms") {
        return matchesSearch && athlete.alarmType === "alarm-red";
      }
      if (filterType === "none") {
        return matchesSearch && athlete.alarmType === "none";
      }
      return matchesSearch;
    });
  }, [athletes, searchTerm, filterType]);

  return (
    <div className="min-h-screen bg-surface flex text-on-surface">
      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 w-[280px] bg-surface-container-lowest border-r border-outline-variant flex flex-col py-stack-lg z-50 transform lg:transform-none transition-transform duration-300 ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="px-gutter mb-stack-lg">
          <h1 className="font-sans text-[28px] leading-8 font-bold text-primary tracking-tight">Coach-Cockpit</h1>
          <p className="text-secondary text-sm font-medium mt-0.5">Performance Labs</p>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <button
            onClick={() => {
              setActiveTab("dashboard");
              setIsMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
              activeTab === "dashboard"
                ? "text-primary font-semibold bg-secondary-container/30"
                : "text-secondary hover:bg-surface-container-low"
            }`}
          >
            <span className="material-symbols-outlined mr-3">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("klienten");
              setIsMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
              activeTab === "klienten"
                ? "text-primary font-semibold bg-secondary-container/30"
                : "text-secondary hover:bg-surface-container-low"
            }`}
          >
            <span className="material-symbols-outlined mr-3">group</span>
            <span className="text-sm font-medium">Klienten</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-[280px] flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="h-16 bg-surface border-b border-outline-variant flex justify-between items-center px-6 lg:px-gutter z-30 sticky top-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-on-surface hover:bg-surface-container-low rounded-lg"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h2 className="text-xl lg:text-2xl font-bold text-on-surface">Coach-Cockpit</h2>
            <div className="relative hidden md:block ml-4">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                search
              </span>
              <input
                className="pl-10 pr-4 py-1.5 bg-surface-container-low border border-transparent rounded-full w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest text-sm transition-all"
                placeholder="Search athletes..."
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-4 lg:gap-6">
            <div className="flex items-center gap-2 lg:gap-3">
              <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
              </button>
              <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
                <span className="material-symbols-outlined">calendar_today</span>
              </button>
            </div>
            <div className="h-8 w-[1px] bg-outline-variant"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-on-surface">Coach Marcus</p>
                <p className="text-[10px] text-secondary uppercase tracking-wider font-bold">Head Trainer</p>
              </div>
              <img
                className="w-10 h-10 rounded-full object-cover border border-outline-variant"
                alt="Coach Marcus Avatar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA9J6xJ_8NiwPmr36XuwdmDTFafUOi3zwEpd9ZpLJZH5OoNZ26GPkcz2gjD4s9wpbyi7JSwTWowFHZ7bAzvtFGxgDyGIEyAoQFhZILShAEfShIseOltbsnACpeYqw6Uf99q5BfH4JUX9zoYj3ML0CnvYiu_KxgIqnWPs52i9UnwtVfix67ejnRT1ZxNAVFfg97_df62vwEftYBMC85RuR6IKoyqUBxEqVW3WQEMMC9qfKKIycAvhZC8g"
              />
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-6 lg:p-gutter max-w-container-max mx-auto w-full space-y-8">
          {/* Active Tab: Dashboard */}
          {activeTab === "dashboard" ? (
            <>
              {/* KPI Cards Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                {/* KPI Card 1 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                  <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
                    Ø Körper-Kompetenz-Score (KKS)
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl lg:text-[40px] font-bold text-on-surface tracking-tight">84.2</span>
                    <span className="text-emerald-600 text-sm font-semibold flex items-center">
                      <span className="material-symbols-outlined text-sm mr-0.5 font-bold">arrow_upward</span>
                      +2.1%
                    </span>
                  </div>
                </div>

                {/* KPI Card 2 */}
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                  <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">
                    Offene Check-ins
                  </p>
                  <div className="flex items-baseline">
                    <span className="text-3xl lg:text-[40px] font-bold text-on-surface tracking-tight">3</span>
                  </div>
                </div>
              </div>

              {/* Roster Table Section */}
              <div className="bg-surface-container-lowest rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                {/* Table Header Filter Area */}
                <div className="px-6 py-5 border-b border-outline-variant flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-surface-container-low/20">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <h3 className="text-lg font-bold text-on-surface">Klienten-Übersicht</h3>
                    {/* Mobile/Tablet Search */}
                    <div className="relative md:hidden w-full max-w-xs">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                        search
                      </span>
                      <input
                        className="pl-10 pr-4 py-1.5 bg-surface-container-low border border-transparent rounded-full w-full focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
                        placeholder="Search athletes..."
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-end sm:self-auto relative">
                    <button
                      onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant rounded-lg text-xs font-semibold text-secondary hover:bg-surface-container-low transition-colors"
                    >
                      <span className="material-symbols-outlined text-base">filter_list</span>
                      Filter: {filterType === "all" ? "Alle" : filterType === "alarms" ? "Nur Alarme" : "Kein Alarm"}
                    </button>
                    {isFilterDropdownOpen && (
                      <div className="absolute right-0 top-full mt-2 w-48 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg z-20 py-1">
                        <button
                          onClick={() => {
                            setFilterType("all");
                            setIsFilterDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs hover:bg-surface-container-low text-on-surface"
                        >
                          Alle anzeigen
                        </button>
                        <button
                          onClick={() => {
                            setFilterType("alarms");
                            setIsFilterDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs hover:bg-surface-container-low text-on-surface"
                        >
                          Nur Alarm-Status
                        </button>
                        <button
                          onClick={() => {
                            setFilterType("none");
                            setIsFilterDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs hover:bg-surface-container-low text-on-surface"
                        >
                          Nur Ohne Alarm
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Main Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-surface-container-low/50">
                        <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider border-b border-outline-variant">
                          Name des Klienten
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider border-b border-outline-variant">
                          Letzter Check-in
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider border-b border-outline-variant text-right">
                          KKS-Score
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider border-b border-outline-variant">
                          Hilfebedarf-Signal
                        </th>
                        <th className="px-6 py-4 text-xs font-semibold text-secondary uppercase tracking-wider border-b border-outline-variant text-right">
                          Aktionen
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant">
                      {isLoading ? (
                        <tr>
                          <td colSpan={5} className="text-center py-12 text-secondary text-sm">
                            <div className="flex items-center justify-center gap-2">
                              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce"></span>
                              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></span>
                              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></span>
                              <span className="ml-1 text-xs font-semibold">Lade Klienten...</span>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        filteredAthletes.map((athlete) => {
                          const isAlarm = athlete.alarmType === "alarm-red";
                          return (
                            <tr
                              key={athlete.id}
                              onClick={() => {
                                if (athlete.name === "Yvonne Gottschlich") {
                                  router.push("/klienten/yvonne-gottschlich");
                                } else {
                                  setSelectedAthlete(athlete);
                                }
                              }}
                              className={`cursor-pointer transition-colors hover:bg-blue-50/30 ${
                                isAlarm ? "bg-red-50/10" : ""
                              }`}
                            >
                              {/* Client Name with Avatar */}
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    className="w-10 h-10 rounded-full object-cover border border-outline-variant"
                                    alt={athlete.name}
                                    src={athlete.avatar}
                                  />
                                  <div>
                                    <p className="text-sm font-semibold text-on-surface">{athlete.name}</p>
                                    <p className="text-xs text-secondary">{athlete.discipline}</p>
                                  </div>
                                </div>
                              </td>

                              {/* Last Check-in */}
                              <td className="px-6 py-4">
                                <p className="text-sm font-medium text-on-surface font-mono">{athlete.lastCheckInDate}</p>
                                <p className="text-[11px] text-secondary font-mono">{athlete.lastCheckInTime}</p>
                              </td>

                              {/* KKS-Score */}
                              <td className="px-6 py-4 text-right">
                                <div className="inline-flex flex-col items-end">
                                  <span
                                    className={`text-lg font-bold font-mono ${
                                      athlete.kks >= 80
                                        ? "text-primary"
                                        : athlete.kks >= 70
                                        ? "text-on-surface"
                                        : "text-tertiary"
                                    }`}
                                  >
                                    {athlete.kks.toFixed(1)}
                                  </span>
                                  <div
                                    className={`flex items-center text-xs ${
                                      athlete.trend === "up"
                                        ? "text-primary"
                                        : athlete.trend === "down"
                                        ? "text-tertiary"
                                        : "text-secondary"
                                    }`}
                                  >
                                    <span className="material-symbols-outlined text-[14px]">
                                      {athlete.trend === "up"
                                        ? "arrow_upward"
                                        : athlete.trend === "down"
                                        ? "arrow_downward"
                                        : "trending_flat"}
                                    </span>
                                    <span className="text-[10px] font-semibold ml-0.5">{athlete.trendValue}</span>
                                  </div>
                                </div>
                              </td>

                              {/* Alarm Status Badge */}
                              <td className="px-6 py-4">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                                    isAlarm
                                      ? "bg-red-50 text-red-600 border border-red-100"
                                      : "bg-slate-100 text-slate-600 border border-slate-200"
                                  }`}
                                >
                                  <span className="material-symbols-outlined text-base">
                                    {isAlarm ? "warning" : "check_circle"}
                                  </span>
                                  {athlete.alarmText}
                                </span>
                              </td>

                              {/* Actions Menu */}
                              <td className="px-6 py-4 text-right">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    alert(`Optionen für ${athlete.name}`);
                                  }}
                                  className="p-2 text-outline hover:text-primary transition-colors rounded-full hover:bg-surface-container-low"
                                >
                                  <span className="material-symbols-outlined">more_vert</span>
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                      {!isLoading && filteredAthletes.length === 0 && (
                        <tr>
                          <td colSpan={5} className="text-center py-8 text-secondary text-sm">
                            Keine Athleten gefunden.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer */}
                <div className="px-6 py-4 border-t border-outline-variant flex justify-between items-center bg-surface-container-low/20">
                  <p className="text-xs font-semibold text-secondary">
                    Zeige {filteredAthletes.length} von {initialAthletes.length} Athleten
                  </p>
                  <div className="flex gap-1.5">
                    <button className="p-1 border border-outline-variant rounded text-secondary hover:bg-surface-container-low disabled:opacity-50" disabled>
                      <span className="material-symbols-outlined text-lg">chevron_left</span>
                    </button>
                    <button className="px-2.5 py-1 border border-primary bg-primary text-on-primary rounded text-xs font-semibold">
                      1
                    </button>
                    <button className="p-1 border border-outline-variant rounded text-secondary hover:bg-surface-container-low disabled:opacity-50" disabled>
                      <span className="material-symbols-outlined text-lg">chevron_right</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-slate-100 shadow-sm text-center">
              <span className="material-symbols-outlined text-5xl text-outline mb-3">group</span>
              <h3 className="text-lg font-bold mb-1">Klienten-Management</h3>
              <p className="text-secondary text-sm max-w-md mx-auto">
                Hier können Sie Ihre Sportler verwalten und neue Klienten zum Performance Lab hinzufügen.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Client File Drawer Simulation (Slide-over panel) */}
      {selectedAthlete && (
        <div className="fixed inset-0 overflow-hidden z-50">
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute inset-0 bg-black/40 transition-opacity"
              onClick={() => setSelectedAthlete(null)}
            />
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md">
                <div className="flex h-full flex-col bg-surface-container-lowest shadow-xl border-l border-outline-variant">
                  <div className="flex-1 overflow-y-auto py-6 px-6">
                    <div className="flex items-start justify-between">
                      <h2 className="text-lg font-bold text-on-surface">Klientenakte</h2>
                      <button
                        onClick={() => setSelectedAthlete(null)}
                        className="rounded-md text-outline hover:text-on-surface focus:outline-none"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </button>
                    </div>

                    <div className="mt-6 flex flex-col items-center text-center pb-6 border-b border-outline-variant">
                      <img
                        className="w-20 h-20 rounded-full object-cover border-2 border-primary mb-3"
                        alt={selectedAthlete.name}
                        src={selectedAthlete.avatar}
                      />
                      <h3 className="text-xl font-bold text-on-surface">{selectedAthlete.name}</h3>
                      <p className="text-sm text-secondary">{selectedAthlete.discipline}</p>
                    </div>

                    <div className="py-6 space-y-6">
                      {/* Vitals Grid */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-surface p-3 rounded-lg border border-outline-variant">
                          <p className="text-[10px] text-secondary uppercase font-bold">Alter</p>
                          <p className="text-sm font-semibold">{selectedAthlete.details.age} Jahre</p>
                        </div>
                        <div className="bg-surface p-3 rounded-lg border border-outline-variant">
                          <p className="text-[10px] text-secondary uppercase font-bold">Ruhepuls</p>
                          <p className="text-sm font-semibold">{selectedAthlete.details.heartRate}</p>
                        </div>
                        <div className="bg-surface p-3 rounded-lg border border-outline-variant">
                          <p className="text-[10px] text-secondary uppercase font-bold">Gewicht / Größe</p>
                          <p className="text-sm font-semibold">
                            {selectedAthlete.details.weight} / {selectedAthlete.details.height}
                          </p>
                        </div>
                        <div className="bg-surface p-3 rounded-lg border border-outline-variant">
                          <p className="text-[10px] text-secondary uppercase font-bold">Durchschnitt Schlaf</p>
                          <p className="text-sm font-semibold">{selectedAthlete.details.sleep}</p>
                        </div>
                      </div>

                      {/* Current Status */}
                      <div>
                        <h4 className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                          Aktueller KKS Status
                        </h4>
                        <div className="flex items-center gap-4 bg-surface p-4 rounded-lg border border-outline-variant">
                          <div className="text-center">
                            <p className="text-[10px] text-secondary font-semibold">SCORE</p>
                            <p className="text-2xl font-bold text-primary font-mono">{selectedAthlete.kks}</p>
                          </div>
                          <div className="h-8 w-[1px] bg-outline-variant" />
                          <div>
                            <p className="text-[10px] text-secondary font-semibold">ALARM-STATUS</p>
                            <span
                              className={`inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
                                selectedAthlete.alarmType === "alarm-red"
                                  ? "bg-red-50 text-red-600"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {selectedAthlete.alarmText}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Notes Section */}
                      <div>
                        <h4 className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                          Anmerkungen & Protokoll
                        </h4>
                        <div className="bg-surface p-4 rounded-lg border border-outline-variant text-sm text-on-surface-variant leading-relaxed">
                          {selectedAthlete.details.notes}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-outline-variant py-4 px-6 bg-surface-container-low/30 flex gap-3">
                    <button
                      onClick={() => alert("Klienten-Daten bearbeiten")}
                      className="flex-1 py-2 px-4 border border-outline-variant rounded-lg text-sm font-semibold text-secondary hover:bg-surface-container-low transition-colors"
                    >
                      Akte bearbeiten
                    </button>
                    <button
                      onClick={() => setSelectedAthlete(null)}
                      className="flex-1 py-2 px-4 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors"
                    >
                      Schließen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
