import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { useTheme } from "../../context/ThemeContext";
import { APP_ROUTES_PATH } from "../../AppConstant";
import { getPanStatusUI } from "../utilities/Utilities";

const PanReviewScreen = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();

    // State for the three consents
    const [consents, setConsents] = useState({
        terms: false,
        identity: false,
        declaration: false
    });

    if (!state?.bank || !state?.deposit || !state?.investmentAmount || !state?.panResult) {
        return (
            <div className="flex flex-col items-center justify-center h-screen space-y-4 p-10 text-center bg-gray-50 dark:bg-slate-900 transition-colors">
                <p className="mb-4 text-gray-500 dark:text-gray-400">Review data missing.</p>
                <button onClick={() => navigate("/")} className="text-indigo-600 font-bold underline">Go Home</button>
            </div>
        );
    }

    const { bank, deposit, isSeniorCitizen, investmentAmount, panNumber, paymentMode, panResult } = state;
    const allConsentsAccepted = Object.values(consents).every(Boolean);

    const handleCheckboxChange = (key) => {
        setConsents(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const statusUI = getPanStatusUI(String(panResult.status));

    const themeClass = isDarkMode ? "dark bg-slate-900 text-white" : "bg-gray-50 text-gray-900";
    const confirmBtnClass = `w-full transition-all py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl active:scale-[0.98] ${allConsentsAccepted
        ? "bg-gray-900 text-white dark:bg-white dark:text-slate-900 hover:bg-indigo-800"
        : "bg-gray-200 dark:bg-slate-800 text-gray-400 cursor-not-allowed"
        }`;
    const secondaryBtnClass = "w-full border-2 border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] hover:bg-gray-100 dark:hover:bg-slate-800 transition-all";

    return (
        <div className={`${themeClass} min-h-screen font-sans pb-32 transition-colors duration-300`}>
            <Header bankName={bank.bankName} />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="mb-8 px-2">
                    <h1 className="text-3xl font-black text-gray-900 dark:!text-white tracking-tight">
                        Please Review Your PAN.
                    </h1>
                    <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">
                        Please double-check the PAN details below.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden mb-8">
                    <div className="p-8 space-y-8">
                        {/* PAN and Status Row */}
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block mb-1">PAN Number</span>
                                <span className="text-3xl font-black text-gray-900 dark:text-white leading-none">
                                    {panResult.panNumber}
                                </span>
                            </div>
                            
                            {/* NEW: Status Label */}
                            <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full ${statusUI.color}`}>
                                <span className={`w-5 h-5 rounded-full ${statusUI.dot} animate-pulse`}>
                                    <span className="sr-only">{statusUI.icon}</span>
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                                    {statusUI.label}
                                </span>
                            </div>
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>

                        <div>
                            <span className="text-[10px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block mb-1">Name as per PAN</span>
                            <span className="text-3xl font-black text-gray-900 dark:text-white leading-none uppercase">
                                {panResult.fullName}
                            </span>
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>

                        {/* Consent Checkboxes Section */}
                        <div className="space-y-4 mb-4">
                            {[
                                { id: 'terms', label: 'I confirm that my country of tax residence is INDIA only.' },
                                { id: 'identity', label: 'I am not a Politically Exposed Person (PEP).' },
                                { id: 'declaration', label: 'By proceeding, I agree to the terms and conditions.' }
                            ].map((item) => (
                                <label key={item.id} className="flex items-start gap-4 cursor-pointer group">
                                    <div className="relative flex items-center mt-1">
                                        <input
                                            type="checkbox"
                                            checked={consents[item.id]}
                                            onChange={() => handleCheckboxChange(item.id)}
                                            className="peer h-6 w-6 cursor-pointer appearance-none rounded-lg border-2 border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 checked:bg-indigo-600 checked:border-indigo-600 transition-all"
                                        />
                                        <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                            </svg>
                                        </span>
                                    </div>
                                    <span className="text-sm font-bold text-gray-700 dark:text-slate-300 leading-tight select-none">
                                        {item.label}
                                    </span>
                                </label>
                            ))}
                        </div>

                        <div className="h-px bg-gray-50 dark:bg-slate-700 w-full"></div>

                        <div className="flex flex-col md:flex-row gap-4">
                            <button
                                onClick={() => navigate(-1)}
                                className={secondaryBtnClass}
                            >
                                Not My PAN
                            </button>
                            <button
                                disabled={!allConsentsAccepted || panResult.status?.toUpperCase() !== 'ACTIVE'}
                                onClick={() => navigate(`${APP_ROUTES_PATH.PAYMENT}`, { state: { ...state, consentsAccepted: true } })}
                                className={confirmBtnClass}
                            >
                                {panResult.status?.toUpperCase() === 'ACTIVE' ? 'Confirm PAN' : 'Invalid PAN Status'}
                            </button>
                        </div>
                    </div>
                </div>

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

export default PanReviewScreen;