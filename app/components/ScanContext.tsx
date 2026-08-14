"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type ScanResult = {
  isVegetableOrFruit: boolean;
  detectedItem: string;
  freshnessScore: number;
  condition: string;
  diseaseDetected: boolean;
  diseaseName: string | null;
  diseaseSymptoms: string | null;
  recommendation: string;
};

export type LoggedScan = ScanResult & { time: string; outcome: string };

type ScanContextType = {
  result: ScanResult | null;
  setResult: (r: ScanResult | null) => void;
  scanning: boolean;
  setScanning: (b: boolean) => void;
  history: LoggedScan[];
  logScan: (r: ScanResult) => void;
  setOutcome: (index: number, outcome: string) => void;
};

const ScanContext = createContext<ScanContextType | null>(null);

export function ScanProvider({ children }: { children: ReactNode }) {
  const [result, setResult] = useState<ScanResult | null>(null);
  const [scanning, setScanning] = useState(false);
  const [history, setHistory] = useState<LoggedScan[]>([]);

  const logScan = (r: ScanResult) => {
    setHistory((h) => [
      { ...r, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), outcome: "—" },
      ...h,
    ]);
  };

  const setOutcome = (index: number, outcome: string) => {
    setHistory((h) => h.map((row, i) => (i === index ? { ...row, outcome } : row)));
  };

  return (
    <ScanContext.Provider value={{ result, setResult, scanning, setScanning, history, logScan, setOutcome }}>
      {children}
    </ScanContext.Provider>
  );
}

export function useScan() {
  const ctx = useContext(ScanContext);
  if (!ctx) throw new Error("useScan must be used inside ScanProvider");
  return ctx;
}
