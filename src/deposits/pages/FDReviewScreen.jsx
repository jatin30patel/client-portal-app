import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { useTheme } from "../../context/ThemeContext";
import { calculateFD, formatTenureShort } from "../utilities/Utilities";
import { APP_ROUTES_PATH } from "../../AppConstant";

const FDReviewScreen = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();
    const [paymentMode, setPaymentMode] = useState("NET_BANKING");

    if (!state?.bank || !state?.deposit || !state?.investmentAmount) {
        return (
            <div className="flex flex-col items-center justify-center h-screen space-y-4 p-10 text-center bg-gray-50 dark:bg-slate-900 transition-colors">
                <p className="mb-4 text-gray-500 dark:text-gray-400">Review data missing.</p>
                <button onClick={() => navigate("/")} className="text-indigo-600 font-bold underline">Go Home</button>
            </div>
        );
    }

    const { bank, deposit, isSeniorCitizen, investmentAmount } = state;
    const interestInfo = isSeniorCitizen ? deposit.seniorCitizenInterest : deposit.noramlInterest;

    // Recalculate for final review
    const amount = parseFloat(investmentAmount) || 0;
    const { maturity: maturityAmount, gain } = calculateFD(
        amount,
        interestInfo.rate,
        interestInfo.tenure,
        interestInfo.interestMode
    );

    const themeClass = isDarkMode ? "dark bg-slate-900 text-white" : "bg-gray-50 text-gray-900";
    const primaryBtnClass = "w-full bg-gray-900 text-white hover:bg-indigo-800 dark:bg-white dark:text-slate-900 transition-all py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl active:scale-[0.98]";

    return (
        <div className={`${themeClass} min-h-screen font-sans pb-32 transition-colors duration-300`}>
            <Header bankName={bank.bankName} />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">

                <div className="mb-8 px-2">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                        Review your investment
                    </h1>
                    <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">
                        Please double-check the details below.
                    </p>
                </div>

                {/* 1. Investment Summary Card */}
                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden mb-8">
                    <div className="p-8 space-y-8">

                        {/* Row 1: Investment Amount */}
                        <div className="flex justify-between items-center">
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block">Investment Amount</span>
                                <span className="text-3xl font-black text-gray-900 dark:text-white leading-none">
                                    ₹{amount.toLocaleString('en-IN')}
                                </span>
                            </div>
                            <button onClick={() => navigate(-1)} className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Edit</button>
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>

                        {/* Row 2: Maturity & Gain */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block">Maturity Amount</span>
                                <span className="text-2xl font-black text-gray-900 dark:text-white">
                                    ₹{(parseInt(maturityAmount) || 0).toLocaleString('en-IN')}
                                </span>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-black text-teal-500 tracking-[0.2em] block">Total Interest Gain</span>
                                <span className="text-2xl font-black text-teal-600 dark:text-teal-400">
                                    +₹{(parseInt(gain) || 0).toLocaleString('en-IN')}
                                </span>
                            </div>
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>

                        {/* Row 3 & 4: Tenure & Yield */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block">Selected Tenure</span>
                                <span className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                                    {formatTenureShort(interestInfo.tenure)}
                                </span>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block">Average Annual Yield</span>
                                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">
                                    {interestInfo.rate.toFixed(2)}% <span className="text-[10px] text-gray-400">p.a.</span>
                                </span>
                            </div>
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>

                        {/* Row 5: Payment Mode */}
                        <div>
                            <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block mb-4">Payment Method</span>
                            <div className="flex gap-3">
                                {/* Net Banking Card */}
                                <div
                                    onClick={() => setPaymentMode("NET_BANKING")}
                                    className={`flex-1 border-2 p-5 rounded-2xl flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 ${paymentMode === "NET_BANKING"
                                        ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/30 scale-[1.02]"
                                        : "border-gray-100 dark:border-slate-700 grayscale opacity-60"
                                        }`}
                                >
                                    <span className="text-2xl">🏦</span>
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${paymentMode === "NET_BANKING" ? "text-indigo-700 dark:text-indigo-300" : "text-gray-500"
                                        }`}>Net Banking</span>
                                </div>

                                {/* UPI Card */}
                                <div
                                    onClick={() => setPaymentMode("UPI")}
                                    className={`flex-1 border-2 p-5 rounded-2xl flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 ${paymentMode === "UPI"
                                        ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/30 scale-[1.02]"
                                        : "border-gray-100 dark:border-slate-700 grayscale opacity-60"
                                        }`}
                                >
                                    <span className="text-2xl">📱</span>
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${paymentMode === "UPI" ? "text-indigo-700 dark:text-indigo-300" : "text-gray-500"
                                        }`}>UPI Pay</span>
                                </div>
                            </div>
                        </div>
                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>
                        {/* Info Note */}
                        <div className="px-6 py-4 bg-teal-50 dark:bg-teal-900/20 rounded-2xl border border-teal-100 dark:border-teal-900/30 mb-10 flex gap-4 items-center">
                            {/* <span className="text-xl">🛡️</span> */}
                            <p className="text-[11px] text-teal-800 dark:text-teal-400 font-bold leading-relaxed">
                                On maturity or withdrawal, the principal and interest will be credited to your the same account.
                            </p>
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>

                        <div className="flex flex-col md:flex-row gap-4">
                            <button onClick={() => navigate(`${APP_ROUTES_PATH.PAN_INPUT}`, { state: { bank, deposit, investmentAmount, isSeniorCitizen, paymentMode } })}
                                className={primaryBtnClass}>
                                Continue to Payment
                            </button>
                        </div>
                    </div>
                </div>



                {/* Footer Action */}
                <div className="flex flex-col gap-4">

                    <button
                        onClick={() => navigate(-1)}
                        className="text-gray-400 dark:text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] hover:text-indigo-600 transition-colors py-2"
                    >
                        Go Back
                    </button>
                </div>

            </main>
        </div>
    );
};

export default FDReviewScreen;