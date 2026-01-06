import { InterestMode } from "../../api/types.gen";

export const getInitials = (name: string) =>
  name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 3);

export const calculateFD = (
  principal: number,
  rate: number,
  tenure: { years?: number; months?: number; days?: number },
  interestMode: InterestMode = "COMPOUND"
) => {
  const P = principal || 0;
  const r = rate / 100;
  const t = (tenure.years || 0) + (tenure.months || 0) / 12 + (tenure.days || 0) / 365;

  // We convert to string to ensure comparison works even if types vary slightly
  const mode = String(interestMode);

  if (mode === "CUMULATIVE") {
    // Quarterly Compounding (Standard Indian FD)
    const n = 4;
    const maturity = P * Math.pow(1 + r / n, n * t);
    return {
      maturity: Math.round(maturity),
      gain: Math.round(maturity - P),
    };
  }

  if (mode === "COMPOUND") {
    // Annual Compounding
    const maturity = P * Math.pow(1 + r, t);
    return {
      maturity: Math.round(maturity),
      gain: Math.round(maturity - P),
    };
  }

  // Default: Simple Interest (For Monthly/Quarterly Payouts)
  const gain = P * r * t;
  return {
    maturity: Math.round(P + gain),
    gain: Math.round(gain),
  };
};

export const formatTenureShort = (t: { years?: number; months?: number; days?: number }) => {
  const parts = [];
  if (t.years) parts.push(`${t.years}y`);
  if (t.months) parts.push(`${t.months}m`);
  if (t.days) parts.push(`${t.days}d`);
  return parts.join(" ") || "0d";
};

export const getPanStatusUI = (status: string) => {
  const normalizedStatus = status || 'INACTIVE';
  switch (normalizedStatus) {
    case 'Active':
      return {
        label: 'Active',
        color: 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
        dot: 'bg-teal-500',
        icon: '✓'
      };
    case 'Inactive':
      return {
        label: 'Inactive',
        color: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
        dot: 'bg-amber-500',
        icon: '!'
      };
    case 'Suspended':
      return {
        label: 'Suspended',
        color: 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400',
        dot: 'bg-red-500',
        icon: '✕'
      };
    default:
      return {
        label: 'Unknown',
        color: 'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-400',
        dot: 'bg-gray-400',
        icon: '?'
      };
  }
};