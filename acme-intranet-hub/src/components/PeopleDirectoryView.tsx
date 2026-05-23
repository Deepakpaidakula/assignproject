import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Users, 
  Search, 
  Mail, 
  Phone, 
  Calendar, 
  Globe, 
  ChevronRight, 
  ArrowRight,
  UserCheck,
  Award,
  BookOpen
} from "lucide-react";
import { Employee, Department } from "../types";

export const PeopleDirectoryView: React.FC = () => {
  const { employeesList } = useIntranet();
  
  const [activeTab, setActiveTab] = useState<"list" | "chart">("list");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDept, setSelectedDept] = useState<Department>("All");
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  const departments: Department[] = ["All", "Engineering", "HR", "Finance", "Marketing", "Operations", "Product"];

  // Filter List matches
  const filteredEmployees = employeesList.filter(emp => {
    const matchesDept = selectedDept === "All" || emp.department === selectedDept;
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          emp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          emp.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  const selectedEmployee = employeesList.find(e => e.id === selectedEmployeeId);

  // Simple hardcoded but dynamic reports structure for Org tree
  // Alex Rivera (emp-1) -> Chief Operating Officer (Root)
  //   ├─ Jessica Taylor (emp-3) [HR]
  //   │    └─ Emily Watson (emp-11)
  //   ├─ Sven Lindstrom (emp-8) [Ops]
  //   ├─ Elena Rostova (emp-5) [Product]
  //   │    └─ Rohan Gupta (emp-10) [UI/UX]
  //   ├─ David Kojo (emp-6) [Marketing]
  //   │    └─ Sophia Martinez (emp-12)
  //   ├─ Diana Prince (emp-7) [Finance]
  //   └─ Marcus Vance (emp-9) [Engineering Head]
  //        ├─ Sarah Chen (emp-2)
  //        ├─ Michael Chang (emp-4)
  //        └─ Lucas Mercer (emp-13)

  return (
    <div className="space-y-6">
      
      {/* Top Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 pb-px">
        <button
          onClick={() => setActiveTab("list")}
          className={`px-5 py-2.5 text-xs font-bold tracking-wide border-b-2 transition ${
            activeTab === "list"
              ? "border-cyan-500 text-slate-905 dark:text-cyan-400"
              : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          People Roster
        </button>
        <button
          onClick={() => setActiveTab("chart")}
          className={`px-5 py-2.5 text-xs font-bold tracking-wide border-b-2 transition ${
            activeTab === "chart"
              ? "border-cyan-500 text-slate-905 dark:text-cyan-400"
              : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          Interactive Org Tree
        </button>
      </div>

      {activeTab === "list" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main List column (Col Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Search and filter bar widgets */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Query names, titles, or active skills (e.g. Figma, React)..."
                  className="w-full pl-9 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:border-cyan-500"
                  aria-label="Search directory"
                />
              </div>

              <select
                aria-label="Filter roster by department"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value as any)}
                className="text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl p-2.5 text-slate-700 dark:text-slate-305 focus:outline-none cursor-pointer"
              >
                {departments.map(d => (
                  <option key={d} value={d}>
                    {d === "All" ? "Filter Department" : `${d} Department`}
                  </option>
                ))}
              </select>
            </div>

            {/* Employee roster cards list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredEmployees.map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => setSelectedEmployeeId(emp.id)}
                  className={`bg-white dark:bg-slate-900 border rounded-2xl p-4 shadow-sm hover:border-cyan-500/30 transition cursor-pointer relative flex flex-col justify-between ${
                    selectedEmployeeId === emp.id 
                      ? "ring-2 ring-cyan-500/20 border-cyan-500" 
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    <img
                      src={emp.avatar}
                      alt={emp.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border border-slate-100 dark:border-slate-800 pointer-events-none"
                    />
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-slate-950 dark:text-white block truncate">{emp.name}</span>
                      <span className="text-xs text-slate-404 block truncate">{emp.title}</span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[8px] font-mono text-slate-500 capitalize w-fit block mt-1">
                        {emp.department}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {emp.skills.slice(0, 3).map(skill => (
                      <span key={skill} className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-850">
                        {skill}
                      </span>
                    ))}
                    {emp.skills.length > 3 && (
                      <span className="text-[9px] text-slate-400 font-mono italic">+{emp.skills.length - 3} more</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Side detail viewing drawer (Col Span 1) */}
          <div className="lg:col-span-1">
            {selectedEmployee ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm sticky top-22 text-center space-y-5">
                <img
                  src={selectedEmployee.avatar}
                  alt={selectedEmployee.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-slate-100 dark:border-slate-800 pointer-events-none"
                />
                <div className="space-y-1">
                  <h4 className="font-bold text-base text-slate-950 dark:text-white leading-none">{selectedEmployee.name}</h4>
                  <span className="text-xs text-slate-400 block">{selectedEmployee.title}</span>
                  <span className="text-[10px] font-mono text-cyan-500 bg-cyan-100/20 px-2 py-0.5 rounded-full inline-block mt-1">
                    {selectedEmployee.department} Guild
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed text-left border-t border-b border-slate-100 dark:border-slate-850 py-3 italic">
                  "{selectedEmployee.bio || "Acme professional contributing to high performance."}"
                </p>

                {/* Sub features context */}
                <div className="space-y-2.5 text-left text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{selectedEmployee.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{selectedEmployee.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Joined: {selectedEmployee.joinDate}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                    <span>Manager: {selectedEmployee.managerName || "Self Authorized (ROOT)"}</span>
                  </div>
                </div>

                {/* Action parameters - Reward points and badges list */}
                <div className="space-y-3.5 pt-3 border-t border-slate-100 dark:border-slate-850 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Award Balances</span>
                    <span className="text-[11px] font-mono text-cyan-400 font-bold">{selectedEmployee.rewardPoints} XP</span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Active Badges ({selectedEmployee.badges.length})</span>
                    <div className="flex gap-1.5 flex-wrap">
                      {selectedEmployee.badges.length === 0 ? (
                        <span className="text-[10px] text-slate-400 italic">No badges awarded yet.</span>
                      ) : (
                        selectedEmployee.badges.map(bId => {
                          const badgeNameMap: Record<string, string> = {
                            "badge-1": "🏆 Player",
                            "badge-2": "💡 Maker",
                            "badge-3": "🧭 Lead",
                            "badge-4": "💻 Tech",
                            "badge-5": "❤️ Cult"
                          };
                          return (
                            <span key={bId} className="text-[10px] font-mono bg-slate-50 dark:bg-slate-955 p-1 px-2 rounded-lg border border-slate-205 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                              {badgeNameMap[bId] || "Badge"}
                            </span>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-64 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-6 text-center text-slate-400">
                <Users className="w-8 h-8 text-slate-300 mb-2" />
                <span className="text-xs">Select any employee card to inspect their directory profile, skills, and reporting lines.</span>
              </div>
            )}
          </div>

        </div>
      ) : (
        /* Organigraph Hierarchy Rendering */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm overflow-x-auto">
          <div className="min-w-[800px] text-center py-6 space-y-6">
            
            {/* Root: Executive Level */}
            <div className="flex justify-center">
              <div className="bg-gradient-to-r from-cyan-950 to-indigo-950 text-white rounded-2xl p-4 border border-cyan-800 w-56 shadow-md text-left relative">
                <span className="text-[8px] font-mono tracking-widest text-cyan-400 block uppercase font-bold">Executive Root</span>
                <span className="font-bold text-xs mt-1 block">Alex Rivera</span>
                <span className="text-[10px] text-slate-300 block">Chief Operating Officer</span>
              </div>
            </div>

            {/* Connecting line */}
            <div className="w-0.5 h-6 bg-slate-200 dark:bg-slate-800 mx-auto" />

            {/* Level 2: Division Heads / Senior Managers */}
            <div className="flex justify-between max-w-5xl mx-auto gap-4">
              
              {/* Jessica HR */}
              <div className="flex flex-col items-center flex-1">
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 w-44 text-left shadow-sm">
                  <span className="text-[8px] font-mono text-pink-500 uppercase block font-bold">Reports to Alex</span>
                  <span className="font-bold text-xs block mt-1">Jessica Taylor</span>
                  <span className="text-[9px] text-slate-400 block truncate">VP of People Ops</span>
                </div>
                {/* reports line */}
                <div className="w-0.5 h-4 bg-slate-200 dark:bg-slate-800" />
                <div className="bg-white dark:bg-slate-900/60 p-2 rounded-lg border border-slate-150 dark:border-slate-850 w-40 text-left">
                  <span className="text-[10px] font-bold block text-slate-700 dark:text-slate-350">Emily Watson</span>
                  <span className="text-[9px] text-slate-400 block">Engagement Specialist</span>
                </div>
              </div>

              {/* Product Spotlight Elena */}
              <div className="flex flex-col items-center flex-1">
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 w-44 text-left shadow-sm">
                  <span className="text-[8px] font-mono text-cyan-400 uppercase block font-bold">Reports to Alex</span>
                  <span className="font-bold text-xs block mt-1">Elena Rostova</span>
                  <span className="text-[9px] text-slate-400 block truncate">Senior Product Manager</span>
                </div>
                {/* reports line */}
                <div className="w-0.5 h-4 bg-slate-200 dark:bg-slate-800" />
                <div className="bg-white dark:bg-slate-900/60 p-2 rounded-lg border border-slate-150 dark:border-slate-850 w-40 text-left">
                  <span className="text-[10px] font-bold block text-slate-700 dark:text-slate-350">Rohan Gupta</span>
                  <span className="text-[9px] text-slate-400 block">Senior UI Designer</span>
                </div>
              </div>

              {/* Engineering VP Marcus */}
              <div className="flex flex-col items-center flex-1">
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 w-44 text-left shadow-sm">
                  <span className="text-[8px] font-mono text-cyan-400 uppercase block font-bold">Reports to Alex</span>
                  <span className="font-bold text-xs block mt-1">Marcus Vance</span>
                  <span className="text-[9px] text-slate-400 block truncate">VP of Engineering</span>
                </div>
                {/* reports line */}
                <div className="w-0.5 h-4 bg-slate-200 dark:bg-slate-800" />
                
                {/* Eng Staff reporting to Marcus */}
                <div className="space-y-2 border-l border-slate-200 dark:border-slate-800 pl-4 text-left">
                  <div className="bg-white dark:bg-slate-900/60 p-2 rounded-lg border border-slate-150 dark:border-slate-850 w-40">
                    <span className="text-[10px] font-bold block text-slate-700 dark:text-slate-350">Sarah Chen</span>
                    <span className="text-[9px] text-slate-400 block">Frontend Architect</span>
                  </div>
                  <div className="bg-white dark:bg-slate-900/60 p-2 rounded-lg border border-slate-150 dark:border-slate-850 w-40">
                    <span className="text-[10px] font-bold block text-slate-700 dark:text-slate-350">Michael Chang</span>
                    <span className="text-[9px] text-slate-400 block">Cloud Staff Engineer</span>
                  </div>
                  <div className="bg-white dark:bg-slate-900/60 p-2 rounded-lg border border-slate-150 dark:border-slate-850 w-40 border-l-2 border-emerald-400">
                    <span className="text-[10px] font-bold block text-slate-700 dark:text-slate-350">Lucas Mercer</span>
                    <span className="text-[9px] text-slate-400 block">Junior Fullstack</span>
                  </div>
                </div>

              </div>

              {/* Marketing Head David */}
              <div className="flex flex-col items-center flex-1">
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 w-44 text-left shadow-sm">
                  <span className="text-[8px] font-mono text-cyan-400 uppercase block font-bold">Reports to Alex</span>
                  <span className="font-bold text-xs block mt-1">David Kojo</span>
                  <span className="text-[9px] text-slate-400 block truncate">Growth & Brand Head</span>
                </div>
                {/* reports line */}
                <div className="w-0.5 h-4 bg-slate-200 dark:bg-slate-800" />
                <div className="bg-white dark:bg-slate-900/60 p-2 rounded-lg border border-slate-150 dark:border-slate-850 w-40 text-left">
                  <span className="text-[10px] font-bold block text-slate-700 dark:text-slate-350">Sophia Martinez</span>
                  <span className="text-[9px] text-slate-400 block">Content Senior Lead</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
