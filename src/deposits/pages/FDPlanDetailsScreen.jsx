import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { useTheme } from "../../context/ThemeContext";
import { APP_ROUTES_PATH } from "../../AppConstant";
import { formatTenureShort } from "../utilities/Utilities";

const FDPlanDetailsScreen = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();
    const [isSeniorCitizen, setIsSeniorCitizen] = useState(false);

    if (!state?.bank || !state?.deposit) {
        return (
            <div className="flex flex-col items-center justify-center h-screen space-y-4 p-10 text-center bg-gray-50 dark:bg-slate-900 transition-colors">
                <p className="mb-4 text-gray-500 dark:text-gray-400">No FD data selected.</p>
                <button onClick={() => navigate("/")} className="text-indigo-600 font-bold underline">Go Home</button>
            </div>
        );
    }

    const { bank, deposit } = state;
    const interestInfo = isSeniorCitizen ? deposit.seniorCitizenInterest : deposit.noramlInterest;
    const otherFds = bank.deposits.filter(d => d !== deposit);
    const themeClass = isDarkMode ? "dark bg-slate-900 text-white" : "bg-gray-50 text-gray-900";

    return (
        <div className={`${themeClass} min-h-screen font-sans pb-32 transition-colors duration-300`}>
            {/* 1. Global Header */}
            <Header bankName={bank.bankName} />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">

                {/* 2. Senior Citizen Toggle Card */}
                <div className="w-full mb-6">
                    <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-6 rounded-[2rem] border border-gray-100 dark:border-slate-700 shadow-sm">
                        <div className="flex flex-col">
                            <span className="font-black text-gray-900 dark:text-white text-lg tracking-tight">Senior Citizen (60+)</span>
                            <span className="text-xs text-indigo-500 font-bold uppercase tracking-wider">Get +0.50% extra yield</span>
                        </div>

                        <button
                            onClick={() => setIsSeniorCitizen(!isSeniorCitizen)}
                            className={`relative inline-flex h-7 w-14 items-center rounded-full transition-all focus:outline-none shadow-inner ${isSeniorCitizen ? 'bg-teal-500' : 'bg-gray-200 dark:bg-slate-700'}`}
                        >
                            <span
                                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-200 shadow-md ${isSeniorCitizen ? 'translate-x-8' : 'translate-x-1'}`}
                            />
                        </button>
                    </div>
                </div>

                {/* 3. Main Stats Hero Card */}
                <div className="w-full mb-10">
                    <div className="flex flex-col gap-8 bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-xl">

                        <div className="grid grid-cols-3 gap-4 border-b border-gray-50 dark:border-slate-700 pb-8">
                            {/* Interest Rate */}
                            <div className="flex flex-col items-center border-r border-gray-50 dark:border-slate-700 px-2">
                                <span className="font-black text-teal-600 dark:text-teal-400 text-3xl leading-none mb-2">
                                    {interestInfo.rate.toFixed(2)}%
                                </span>
                                <span className="text-gray-400 text-[10px] uppercase tracking-widest font-black text-center">
                                    Rate p.a.
                                </span>
                            </div>

                            {/* Tenure */}
                            <div className="flex flex-col items-center border-r border-gray-50 dark:border-slate-700 px-2">
                                <span className="font-black text-gray-800 dark:text-white text-3xl leading-none mb-2">
                                    {formatTenureShort(interestInfo.tenure)}
                                </span>
                                <span className="text-gray-400 text-[10px] uppercase tracking-widest font-black text-center">
                                    Duration
                                </span>
                            </div>

                            {/* Mode */}
                            <div className="flex flex-col items-center px-2">
                                <span className="font-black text-indigo-600 dark:text-indigo-400 text-xl leading-none mb-2 pt-1">
                                    {interestInfo.interestMode}
                                </span>
                                <span className="text-gray-400 text-[10px] uppercase tracking-widest font-black text-center">
                                    Payout
                                </span>
                            </div>
                        </div>

                        {/* Primary CTA */}
                        <div className="w-full">
                            <button
                                onClick={() => navigate(`${APP_ROUTES_PATH.FD_INVESTMENT}`, { state: { bank, deposit, isSeniorCitizen } })}
                                className="w-full bg-gray-900 text-white hover:bg-indigo-800 hover:text-white text-white bg-gray-900 dark:bg-indigo-600 hover:scale-[1.02] text-white py-5 rounded-3xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl active:scale-[0.98] transition-all"
                            >
                                Invest in this plan
                            </button>
                        </div>
                    </div>
                </div>

                {/* 4. Alternative Plans Section */}
                <div className="mb-4 flex items-center gap-3 pl-8 pt-2">
                    <span className="text-xl font-bold text-gray-400 dark:text-white">Alterneative Tenures</span>
                    <div className="h-px flex-grow bg-gray-200 dark:bg-slate-700"></div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden mb-12">
                    <div className="grid grid-cols-3 items-center py-4 px-8 bg-gray-50 dark:bg-slate-900/50 border-b border-gray-100 dark:border-slate-700">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rate</span>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Duration</span>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Action</span>
                    </div>
                    {otherFds.length > 0 ? (
                        <div className="divide-y divide-gray-50 dark:divide-slate-700" >
                            {otherFds.map((depo, idx) => {
                                const info = isSeniorCitizen ? depo.seniorCitizenInterest : depo.noramlInterest;

                                return (
                                    <div
                                        key={idx}
                                        className="grid grid-cols-3 items-center py-6 px-8 hover:bg-indigo-50/30 dark:hover:bg-slate-700/50 transition-all group"
                                    >
                                        <div className="flex flex-col">
                                            <span className="text-xl font-black text-teal-600 dark:text-teal-400">
                                                {info.rate.toFixed(2)}%
                                            </span>
                                            <span className="text-[9px] text-gray-400 uppercase font-bold tracking-tighter">per annum</span>
                                        </div>

                                        <div className="flex flex-col items-center">
                                            <span className="text-base font-bold text-gray-800 dark:text-gray-100">
                                                {formatTenureShort(info.tenure)}
                                            </span>
                                        </div>

                                        <div className="flex justify-end">
                                            <button
                                                onClick={() => navigate(`/fdinvest`, { state: { bank, deposit: depo, isSeniorCitizen } })}
                                                // className="flex-2 bg-gray-900 text-white hover:bg-indigo-800 hover:text-white text-white py-3 px-5 rounded-2xl font-bold text-base uppercase tracking-widest shadow-2xl transition-all"
                                                className="bg-gray-900 text-white hover:bg-indigo-800 hover:text-white text-white dark:text-gray-200 text-[10px] font-black py-2.5 px-5 rounded-xl transition-all uppercase tracking-widest"
                                            >
                                                Select
                                            </button>
                                        </div>
                                    </div>
                                );
                            }
                            )}
                        </div>
                    )
                        : (
                            <div className="py-12 text-center text-gray-400 dark:text-gray-500 italic text-sm">
                                No other tenures available for this bank.
                            </div>
                        )}
                </div>
            </main>

            {/* Floating Navigation */}
            <div className="fixed bottom-8 left-0 right-0 z-40 pointer-events-none">
                <div className="max-w-xs mx-auto pointer-events-auto">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-full bg-gray-900 text-white hover:bg-indigo-800 hover:text-white text-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl active:scale-95 transition-all"
                    >
                        ← Back to List
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FDPlanDetailsScreen;