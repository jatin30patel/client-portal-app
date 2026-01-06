import React, { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BankAvatar } from "../components/BankAvatar";
import Header from "../components/Header"; // Global Header
import { useTheme } from "../../context/ThemeContext"; // Global Theme Hook
import CustomSelect from "../components/CustomDropdown";
import { APP_ROUTES_PATH } from "../../AppConstant";

const FDOptionsScreen = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  // State for Filters
  const [minRate, setMinRate] = useState("");
  const [selectedRange, setSelectedRange] = useState("all");
  const [sortOrder, setSortOrder] = useState('desc');

  if (!state?.bank) return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4 bg-gray-50 dark:bg-slate-900 transition-colors">
      <p className="text-gray-500 dark:text-gray-400 font-medium">No bank data available.</p>
      <button onClick={() => navigate("/")} className="text-indigo-600 font-bold underline">Return Home</button>
    </div>
  );

  const { bank } = state;

  const formatTenureTitle = (t) => {
    if (!t) return "N/A";
    const parts = [];
    if (t.years) parts.push(`${t.years} years`);
    if (t.months) parts.push(`${t.months} months`);
    if (t.days) parts.push(`${t.days} day`);
    return parts.join(" ") || "0 days";
  };

  const tenureOptions = [
    { value: "all", label: "All Durations" },
    { value: "1-2", label: "1 to 2 Years" },
    { value: "2-3", label: "2 to 3 Years" },
    { value: "3-5", label: "3 to 5 Years" },
    { value: "5+", label: "Above 5 Years" }
  ];

  const filteredDeposits = useMemo(() => {
    if (!bank.deposits) return [];
    return bank.deposits
      .filter((deposit) => {
        const rate = deposit.noramlInterest.rate;
        const years = deposit.noramlInterest.tenure.years || 0;
        const matchesRate = minRate === "" || rate >= parseFloat(minRate);

        let matchesTenure = true;
        if (selectedRange === "1-2") matchesTenure = years >= 1 && years < 2;
        else if (selectedRange === "2-3") matchesTenure = years >= 2 && years < 3;
        else if (selectedRange === "3-5") matchesTenure = years >= 3 && years <= 5;
        else if (selectedRange === "5+") matchesTenure = years > 5;

        return matchesRate && matchesTenure;
      })
      .sort((a, b) => {
        const rateA = a.noramlInterest.rate;
        const rateB = b.noramlInterest.rate;
        return sortOrder === 'desc' ? rateB - rateA : rateA - rateB;
      });
  }, [bank.deposits, minRate, selectedRange, sortOrder]);

  const themeClass = isDarkMode ? "dark bg-slate-900 text-white" : "bg-gray-50 text-gray-900";

  return (
    <div className={`${themeClass} min-h-screen transition-colors duration-300 pb-32`}>
      {/* 1. Global Header */}
      <Header bankName={bank.bankName} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">

        {/* 2. Filter Bar */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] shadow-xl border border-gray-100 dark:border-slate-700 mb-8 transition-all">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">

            {/* Input Field with Label */}
            <div className="flex flex-col space-y-2">
              <label className="text-[11px] uppercase font-black text-indigo-500 dark:text-indigo-400 tracking-widest ml-1">
                Minimum Rate
              </label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.00"
                  value={minRate}
                  onChange={(e) => setMinRate(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 bg-gray-50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 rounded-2xl text-sm font-semibold focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400 dark:text-white"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">%</span>
              </div>
            </div>

            {/* Custom Styled Responsive Dropdown */}
            <CustomSelect
              label="Tenure Period"
              value={selectedRange}
              onChange={setSelectedRange}
              options={tenureOptions}
            />

            {/* Sort Toggle Button */}
            <button
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-[0.98]"
            >
              <svg className={`w-4 h-4 transition-transform duration-300 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
              {sortOrder === 'desc' ? "High Interest First" : "Low Interest First"}
            </button>

          </div>
        </div>

        {/* 3. Results Header */}
        <div className="flex justify-between items-center mb-4 px-2">
          <h2 className="text-xl font-bold text-gray-400 dark:text-white">Available FD Plans</h2>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{filteredDeposits.length} Results</span>
        </div>

        {/* 4. The List Container */}
        <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden">
          {filteredDeposits.length > 0 ? (
            <div className="divide-y divide-gray-100 dark:divide-slate-700">
              {filteredDeposits.map((deposit, idx) => (
                <div key={idx}
                  onClick={() => navigate(`${APP_ROUTES_PATH.FD_PLANS}`, { state: { bank, deposit } })}
                  className="flex items-center justify-between p-6 hover:bg-indigo-50/30 dark:hover:bg-slate-700/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <BankAvatar url={bank.assestUrl} name={bank.bankName} />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                          {formatTenureTitle(deposit.noramlInterest.tenure)}
                        </h3>
                        {idx === 0 && sortOrder === 'desc' && (
                          <span className="bg-teal-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                            Best ROI
                          </span>
                        )}
                        {idx === filteredDeposits.length - 1 && sortOrder !== 'desc' && (
                          <span className="bg-teal-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                            Best ROI
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-xs mt-1 font-medium">{bank.bankName} • {bank.deposits?.[0]?.ratings}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="block text-2xl font-black text-teal-600 dark:text-teal-400 leading-none">
                        {deposit.noramlInterest.rate.toFixed(2)}%
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Interest Rate</span>
                    </div>
                    <span className="text-gray-300 dark:text-slate-600 text-2xl group-hover:translate-x-1 transition-transform">›</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <span className="text-5xl mb-4">🔍</span>
              <p className="text-gray-500 dark:text-gray-400 italic">No FDs match your current filters.</p>
              <button
                onClick={() => { setMinRate(""); setSelectedRange("all") }}
                className="mt-4 text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* 5. Floating Action Bar */}
      <div className="fixed bottom-8 left-0 right-0 z-40">
        <div className="max-w-md mx-auto px-6 flex gap-3">
          <button className="flex-1 bg-gray-900 text-white hover:bg-indigo-800 hover:text-white text-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl active:scale-95 transition-all"        >
            Compare Plans
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 bg-gray-900 text-white hover:bg-indigo-800 hover:text-white text-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl active:scale-95 transition-all">
            Back
          </button>
        </div>
      </div>
    </div>
  );
};
export default FDOptionsScreen;