import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BankAvatar } from "../components/BankAvatar";
import Header from "../components/Header"; // 1. Import the new Header component
import { useTheme } from "../../context/ThemeContext"; // 2. Import global theme hook
import { MockBankService } from "../service/mock/MockBankService";
import { ServerBankService } from "../service/impl/ServerBankService";
import { APP_ROUTES_PATH } from "../../AppConstant";

const FixedDepositScreen = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme(); // 3. Use global state instead of local useState
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);

  const useMock = true;
  const bankService = useMock ? new MockBankService() : new ServerBankService();

  useEffect(() => {
    bankService.getFixedDeposits()
      .then(data => {
        setBanks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch banks", err);
        setLoading(false);
      });
  }, []);

  const partnerBanks = banks.filter(b => b.isPartnerBank);
  const otherBanks = banks.filter(b => !b.isPartnerBank);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-slate-900">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-600"></div>
      </div>
    );
  }

  // Theme class now reacts to the global context
  const themeClass = isDarkMode ? "dark bg-slate-900 text-white" : "bg-gray-50 text-gray-900";

  return (
    <div className={`${themeClass} min-h-screen transition-colors duration-300`}>

      {/* 4. Use the new Header component and pass props if needed */}
      <Header bankName="Fixed Deposit Investment" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* PARTNER BANKS SECTION */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Partner Institutions</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Directly integrated for seamless investment.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {partnerBanks.map((bank) => (
              <div
                key={bank.id}
                onClick={() => navigate(`${APP_ROUTES_PATH.BANKS}`, { state: { bank } })}
                className="group bg-white dark:bg-slate-800 p-8 rounded-[2rem] border border-gray-100 dark:border-slate-700 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-6">
                  <BankAvatar url={bank.assestUrl} name={bank.bankName} className="w-14 h-14" />
                  <span className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    {bank.deposits?.[0]?.ratings || 'A+ Rated'}
                  </span>
                </div>
                <div>
                  <span className="block text-xl font-bold text-gray-800 dark:text-gray-100">{bank.bankName}</span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="block text-3xl font-black text-teal-600 dark:text-teal-400">
                      {bank.deposits?.[0]?.noramlInterest?.rate}%
                    </span>
                    <span className="text-xs text-gray-400 uppercase font-bold tracking-widest">Returns p.a.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* OTHER BANKS SECTION */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-bold">Market Rates</h2>
            <div className="h-[1px] flex-grow bg-gray-200 dark:bg-slate-700"></div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-gray-100 dark:border-slate-700 overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 divide-y divide-gray-100 dark:divide-slate-700">
              {otherBanks.map((bank, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row justify-between items-center p-6 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors gap-4"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <BankAvatar url={bank.assestUrl} name={bank.bankName} />
                    <div>
                      <span className="block font-bold text-gray-800 dark:text-gray-100">{bank.bankName}</span>
                      <span className="text-xs text-gray-400">Secondary Market</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8">
                    <div className="text-left sm:text-right">
                      <span className="block text-xl font-bold text-gray-700 dark:text-gray-200">
                        {bank.deposits?.[0]?.noramlInterest?.rate}%
                      </span>
                      <span className="text-[10px] text-gray-400 uppercase font-bold">Standard Rate</span>
                    </div>
                    <button 
                    className="border border-gray-200 px-6 py-2 rounded-xl font-bold text-sm bg-gray-900 hover:bg-indigo-800 hover:text-white text-white transition-all">
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default FixedDepositScreen;