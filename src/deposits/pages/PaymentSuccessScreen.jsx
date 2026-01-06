import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import Header from "../components/Header";

const PaymentSuccessScreen = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();

    // Fallback if accessed directly without payment state
    const amount = state?.investmentAmount || "0";
    const bankName = state?.bank?.bankName || "the bank";
    const { bank, deposit, isSeniorCitizen, investmentAmount, panNumber, paymentMode, concents } = state;

    const themeClass = isDarkMode ? "dark bg-slate-900" : "bg-white";
    const primaryBtnClass = "w-full bg-gray-900 text-white hover:bg-indigo-800 dark:bg-white dark:text-slate-900 transition-all py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl active:scale-[0.98]";


    return (
        <div className={`${themeClass} min-h-screen font-sans pb-32 transition-colors duration-300`}>
            <Header bankName={bank.bankName} />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden mb-8 justify-center text-center px-6">
                    {/* 1. Animated Success Symbol */}
                    <div className="relative mb-8 flex justify-center mt-4">
                        {/* Outer pulse effect */}
                        <div className="absolute inset-0 bg-teal-500/20 rounded-full animate-ping scale-75"></div>

                        {/* Success Circle */}
                        <div className="relative w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-teal-500/40">
                            <svg
                                className="w-12 h-12 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="4"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                    className="animate-dash"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* 2. Success Messages */}
                    <div className="space-y-3 mb-12">
                        <p className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                            Payment Successful
                        </p>
                        <p className="text-gray-500 dark:text-slate-400 text-lg leading-relaxed">
                            Your payment of <span className="text-gray-900 dark:text-white font-black">₹{parseInt(amount).toLocaleString('en-IN')}</span> for your Fixed Deposit with {bankName} has been processed successfully.
                        </p>
                    </div>

                    {/* 3. Status Badge */}
                    <div className="inline-flex items-center gap-2 bg-teal-50 dark:bg-teal-900/30 px-4 py-2 rounded-full mb-12">
                        <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                        <span className="text-[10px] font-black text-teal-700 dark:text-teal-400 uppercase tracking-widest">
                            Investment Confirmed
                        </span>
                    </div>

                    <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <button
                            onClick={() => navigate(`${APP_ROUTES_PATH.PAYMENT_SUCCESS}`, { state: { bank, deposit, panNumber, investmentAmount, consentsAccepted: true } })}
                            className={primaryBtnClass}
                        >
                            Generate FD Receipt
                        </button>
                    </div>
                    <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>
                </div>

                {/* 4. Action Buttons */}
                 <button
                    onClick={() => navigate(-1)}
                    className="w-full text-center text-gray-400 dark:text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] py-6"
                >
                    Go Back
                </button>
            </main>
        </div>
    );
};

export default PaymentSuccessScreen;