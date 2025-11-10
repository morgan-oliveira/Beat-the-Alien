import { createContext, useState, useContext } from "react";
import type { ReactNode } from 'react';

type ISPContextType = {
  isp: number;
  setisp: React.Dispatch<React.SetStateAction<number>>;
  ispByteMult: number;
};

export const ISPContext = createContext<ISPContextType | null>(null);

export function useISP() {
  const ctx = useContext(ISPContext);
  if (!ctx) throw new Error("useISP must be used within <ISPProvider>");
  return ctx;
}

export const ISPProvider = ({ children }: { children: ReactNode }) => {
  const [isp, setisp] = useState(0);

  // ispByteMult é um valor *derivado* → não precisa guardar em state
  const ispByteMult = isp / 1000;

  return (
    <ISPContext.Provider value={{ isp, setisp, ispByteMult }}>
      {children}
    </ISPContext.Provider>
  );
};
