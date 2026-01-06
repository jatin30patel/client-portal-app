import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { useTheme } from "../../context/ThemeContext";
import { calculateFD, formatTenureShort } from "../utilities/Utilities";
import { BankAvatar } from "../components/BankAvatar";
import { APP_ROUTES_PATH } from "../../AppConstant";

const PaymentScreen = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();

    if (!state?.bank || !state?.deposit || !state?.investmentAmount) {
        return (
            <div className="flex flex-col items-center justify-center h-screen space-y-4 p-10 text-center bg-gray-50 dark:bg-slate-900 transition-colors">
                <p className="mb-4 text-gray-500 dark:text-gray-400">Review data missing.</p>
                <button onClick={() => navigate("/")} className="text-indigo-600 font-bold underline">Go Home</button>
            </div>
        );
    }

    const { bank, deposit, isSeniorCitizen, investmentAmount, panNumber, paymentMode, concents } = state;
    // const allConsentsAccepted = Object.values(concents).every(Boolean);
    const interestInfo = isSeniorCitizen ? deposit.seniorCitizenInterest : deposit.noramlInterest;

    const handleCheckboxChange = (key) => {
        setConsents(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const themeClass = isDarkMode ? "dark bg-slate-900 text-white" : "bg-gray-50 text-gray-900";
    const primaryBtnClass = "w-full bg-gray-900 text-white hover:bg-indigo-800 dark:bg-white dark:text-slate-900 transition-all py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl active:scale-[0.98]";

    return (
        <div className={`${themeClass} min-h-screen font-sans pb-32 transition-colors duration-300`}>
            <Header bankName={bank.bankName} />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">

                <div className="mb-8 px-2">
                    <h1 className="text-3xl font-black text-gray-900 dark:!text-white tracking-tight">
                        Complete your payment
                    </h1>
                    <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">
                        On maturity, you will receive your funds in the same account that you use for making your payment
                    </p>
                </div>

                {/* 1. PAN Details Card */}
                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden mb-8">
                    <div className="p-8 space-y-8">
                        <div className="flex flex-col space-y-4">
                            {/* Amount Section */}
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block mb-2">
                                    Paying
                                </span>
                                <span className="text-3xl font-black text-gray-900 dark:text-white leading-none">
                                    ₹{parseInt(investmentAmount).toLocaleString('en-IN')}
                                </span>
                            </div>

                            {/* Bank Info Row - Avatar and Name */}
                            <div className="flex items-center gap-3 pt-2">
                                <BankAvatar
                                    url={bank.assestUrl}
                                    name={bank.bankName}
                                    className="w-10 h-10 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700"
                                />
                                <span className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
                                    {bank.bankName}
                                </span>
                            </div>
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block">Tenure</span>
                                <span className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                                    {formatTenureShort(interestInfo.tenure)}
                                </span>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block">Interest</span>
                                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">
                                    {interestInfo.rate.toFixed(2)}% <span className="text-[10px] text-gray-400">p.a.</span>
                                </span>
                            </div>
                            <div>
                                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">
                                    Reinvest
                                </span>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block">Maturity</span>

                            </div>
                        </div>
                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>
                        <div className="space-y-4 mt-10 px-2">
                            {/* Benefit 1 */}
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center">
                                    <svg
                                        className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-sm font-bold text-gray-700 dark:text-slate-300 leading-tight">
                                    High interest rate that's safe from fluctuations
                                </span>
                            </div>

                            {/* Benefit 2 */}
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center">
                                    <svg
                                        className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-sm font-bold text-gray-700 dark:text-slate-300 leading-tight">
                                    Easy FD booking and withdrawal
                                </span>
                            </div>
                        </div>
                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>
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
                        <div className="flex flex-col md:flex-row gap-4">
                            <button
                                onClick={() => navigate(`${APP_ROUTES_PATH.PAYMENT_SUCCESS}`, { state: { bank,deposit,panNumber,investmentAmount, consentsAccepted: true } })}
                                className={primaryBtnClass}
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                </div>



                {/* 3. Footer Actions */}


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

export default PaymentScreen;