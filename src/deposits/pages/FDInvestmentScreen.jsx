import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { useTheme } from "../../context/ThemeContext";
import { calculateFD, formatTenureShort } from "../utilities/Utilities";
import { APP_ROUTES_PATH } from "../../AppConstant";

const FDInvestmentScreen = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();
    const [investmentAmount, setInvestmentAmount] = useState("100000");

    const suggestedAmounts = [10000, 25000, 50000, 100000, 200000, 500000];

    if (!state?.bank || !state?.deposit) {
        return (
            <div className="flex flex-col items-center justify-center h-screen space-y-4 p-10 text-center bg-gray-50 dark:bg-slate-900 transition-colors">
                <p className="mb-4 text-gray-500 dark:text-gray-400">No FD data selected.</p>
                <button onClick={() => navigate("/")} className="text-indigo-600 font-bold underline">Go Home</button>
            </div>
        );
    }

    const { bank, deposit, isSeniorCitizen } = state;
    const interestInfo = isSeniorCitizen ? deposit.seniorCitizenInterest : deposit.noramlInterest;

    // Calculation Logic
    const amount = parseFloat(investmentAmount) || 0;
    const { maturity: maturityAmount, gain } = calculateFD(
        amount,
        interestInfo.rate,
        interestInfo.tenure,
        interestInfo.interestMode
    );

    const themeClass = isDarkMode ? "dark bg-slate-900 text-white" : "bg-gray-50 text-gray-900";

    // Consistent Button Style
    const primaryBtnClass = "w-full bg-gray-900 text-white hover:bg-indigo-800 hover:text-white text-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl active:scale-95 transition-all";

    return (
        <div className={`${themeClass} min-h-screen font-sans pb-32 transition-colors duration-300`}>
            <Header bankName={bank.bankName} />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                {/* 1. Plan Summary Card */}
                <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-sm mb-8">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <span className="text-[10px] uppercase font-black text-indigo-500 tracking-widest mb-1 block">Active Plan</span>
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">
                                {interestInfo.rate.toFixed(2)}%
                                <span className="text-gray-400 dark:text-gray-500 font-medium mx-1">for</span>
                                {formatTenureShort(interestInfo.tenure)}
                            </h2>
                        </div>
                        <div className="bg-indigo-50 dark:bg-indigo-900/30 px-4 py-2 rounded-xl text-center">
                            <span className="block text-[9px] font-black text-indigo-400 uppercase tracking-tighter">Payout</span>
                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{interestInfo.interestMode}</span>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-gray-50 dark:border-slate-700 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
                            {isSeniorCitizen ? "Senior Citizen Benefits Applied (+0.50%)" : "Standard Individual Rates Applied"}
                        </span>
                    </div>
                </div>

                {/* 2. Amount Input Section */}
                <div className="mb-8">
                    <label className="text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-4 ml-2 block">
                        How much do you want to invest?
                    </label>
                    <div className="relative mb-6">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-gray-300 dark:text-slate-600">₹</span>
                        <input
                            type="number"
                            value={investmentAmount}
                            onChange={(e) => setInvestmentAmount(e.target.value)}
                            className="w-full pl-12 pr-6 py-6 bg-white dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 dark:focus:border-indigo-400 rounded-[2rem] text-3xl font-black text-gray-900 dark:text-white outline-none transition-all shadow-sm placeholder:text-gray-300 dark:placeholder:text-slate-600"
                            placeholder="0"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {suggestedAmounts.map((amt) => (
                            <button
                                key={amt}
                                onClick={() => setInvestmentAmount(amt.toString())}
                                className={`px-5 py-2.5 rounded-2xl text-[11px] font-black transition-all border-2 
                                    ${investmentAmount === amt.toString()
                                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
                                        : 'bg-white dark:bg-slate-800 border-gray-100 dark:border-slate-700 text-gray-600 dark:text-gray-400 hover:border-indigo-400'
                                    }`}
                            >
                                ₹{amt.toLocaleString('en-IN')}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 3. Result Card (Compounding Visual) */}
                <div className="relative group mb-8">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-teal-500 rounded-[2.6rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative bg-indigo-600 dark:bg-indigo-900 rounded-[2.5rem] p-10 text-white shadow-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:divide-x divide-indigo-400/30">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-2">Maturity Amount</span>
                                <span className="text-4xl font-black tracking-tighter">
                                    ₹{(parseInt(maturityAmount) || 0).toLocaleString('en-IN')}
                                </span>
                            </div>
                            <div className="flex flex-col md:pl-8">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-2">Total Earnings</span>
                                <span className="text-3xl font-black text-teal-300 tracking-tighter">
                                    +₹{(parseInt(gain) || 0).toLocaleString('en-IN')}
                                </span>
                            </div>
                        </div>
                        <div className="mt-8 pt-8 border-t border-indigo-400/20">
                            <p className="text-[11px] font-bold opacity-80 leading-relaxed text-center italic">
                                Total annualized yield: <span className="text-white not-italic font-black text-sm">{interestInfo.rate}%</span> p.a.
                            </p>
                        </div>
                    </div>
                </div>

                {/* 4. Settings/Info Row */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] border border-gray-100 dark:border-slate-700 shadow-sm flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/40 rounded-full flex items-center justify-center">
                            <span className="text-indigo-600">🔄</span>
                        </div>
                        <div className="flex flex-col">
                            {/* Explicitly set light mode (text-gray-900) and dark mode (dark:text-white) */}
                            <span className="block font-black text-sm text-gray-900 dark:text-white transition-colors">
                                Reinvest on maturity
                            </span>
                            <span className="block text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-0.5">
                                Automatic Renewal
                            </span>
                        </div>
                    </div>
                    <span className="px-5 py-1.5 bg-gray-100 dark:bg-slate-700 rounded-full text-[10px] font-black text-gray-500 dark:text-gray-300">YES</span>
                </div>

                {/* 5. Footer Actions */}
                <div className="flex flex-col gap-4">
                    <button className={primaryBtnClass}
                        onClick={() => navigate(`${APP_ROUTES_PATH.FD_REVIEW}`, { state: { bank, deposit, investmentAmount, isSeniorCitizen } })}
                    >
                        Continue to Invest
                    </button>
                </div>

            </main>
            <button
                onClick={() => navigate(-1)}
                className="w-full text-center text-gray-400 dark:text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] py-6"
            >
                Go Back
            </button>
        </div>
    );
};

export default FDInvestmentScreen;