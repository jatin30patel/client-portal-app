import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import Header from "../components/Header";
import { APP_ROUTES_PATH } from "../../AppConstant";
import { MockBankService } from "../service/mock/MockBankService";
import { ServerBankService } from "../service/impl/ServerBankService";

// Note: Ensure BankService logic is imported or defined. 
// For now, I'm assuming a standard verification pattern.

const PanInputScreen = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();
    
    // 1. Added missing state
    const [panNumber, setPanNumber] = useState("");
    const [loading, setLoading] = useState(false);
    const [inputError, setInputError] = useState("");

    // Simple PAN validation regex
    const isValidPan = (pan) => /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase());

    const useMock = true;
    const bankService = useMock ? new MockBankService() : new ServerBankService();

    if (!state?.bank || !state?.deposit || !state?.investmentAmount) {
        return (
            <div className="flex flex-col items-center justify-center h-screen space-y-4 p-10 text-center bg-gray-50 dark:bg-slate-900 transition-colors">
                <p className="mb-4 text-gray-500 dark:text-gray-400">Review data missing.</p>
                <button onClick={() => navigate("/")} className="text-indigo-600 font-bold underline">Go Home</button>
            </div>
        );
    }

    const { bank, deposit, isSeniorCitizen, investmentAmount, paymentMode } = state;
    const themeClass = isDarkMode ? "dark bg-slate-900" : "bg-gray-50";

    const primaryBtnClass = `w-full py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl active:scale-[0.98] 
        ${isValidPan(panNumber) && !loading
            ? "bg-gray-900 text-white dark:bg-white dark:text-slate-900 hover:bg-indigo-800"
            : "bg-gray-200 text-gray-400 dark:bg-slate-700 cursor-not-allowed"}`;

    const onConfirm = async () => {
        try {
            setInputError("");
            setLoading(true);
            const panResult = await bankService.retrievePanDetails(panNumber);
            navigate(`${APP_ROUTES_PATH.PAN_REVIEW}`, { state: { bank, deposit, investmentAmount, isSeniorCitizen, paymentMode, panResult } })
        } catch (err) {
            if (err.status === 404) {
                setInputError("We couldn't find a record for this PAN. Please check and try again.");
            } else {
                setInputError("Something went wrong. Please try again later.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`${themeClass} min-h-screen font-sans transition-colors duration-300 pb-20`}>
            <Header bankName={bank.bankName} />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                {/* Title Section */}
                <div className="mb-8 px-2">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                        PAN details
                    </h1>
                    <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">
                        Your PAN details will be used for bank verification.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden">
                    
                    {/* Input Field */}
                    <div className="mb-8 group">
                        <label className="text-[11px] uppercase font-black text-gray-400 dark:text-slate-500 tracking-[0.2em] block mb-4 ml-1">
                            Enter Your PAN
                        </label>

                        <div className="relative">
                            <input
                                type="text"
                                maxLength={10}
                                disabled={loading}
                                value={panNumber}
                                onChange={(e) => {
                                    setPanNumber(e.target.value.toUpperCase());
                                    if(inputError) setInputError("");
                                }}
                                className={`w-full px-6 py-5 bg-white dark:bg-slate-900 border-2 rounded-2xl text-xl font-bold uppercase tracking-widest outline-none transition-all shadow-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-slate-600 
                                ${inputError ? 'border-red-500' : 'border-gray-100 dark:border-slate-700 focus:border-indigo-600 dark:focus:border-indigo-400'}`}
                                placeholder="ABCDE1234F"
                            />

                            {/* Status Icon/Loader */}
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center">
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    panNumber.length === 10 && (
                                        isValidPan(panNumber) ? 
                                            <span className="text-teal-500 text-xl font-black">✓</span> : 
                                            <span className="text-red-500 text-xl font-black">!</span>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Error Messages */}
                        {inputError && (
                            <p className="mt-3 text-xs text-red-500 font-bold ml-2">{inputError}</p>
                        )}
                        {!inputError && panNumber.length > 0 && !isValidPan(panNumber) && panNumber.length === 10 && (
                            <p className="mt-3 text-xs text-red-500 font-bold ml-2">Invalid PAN format</p>
                        )}
                    </div>

                    {/* Footer Action */}
                    <button
                        disabled={!isValidPan(panNumber) || loading}
                        onClick={onConfirm}
                        className={primaryBtnClass}
                    >
                        {loading ? "Verifying..." : "Confirm PAN"}
                    </button>

                    {/* Security Note */}
                    <div className="flex items-center justify-center gap-2 mt-8 opacity-60">
                        <span className="text-xs">🔒</span>
                        <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">
                            Secured by 256-bit encryption
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PanInputScreen;