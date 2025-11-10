import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";

type RegisterState = {
  cost: number;
  qty: number;
  costUnit: number;
};

type RegisterContextType = {
  register: RegisterState;
  setRegister: React.Dispatch<React.SetStateAction<RegisterState>>;
};

export const RegisterContext = createContext<RegisterContextType | null>(null);

export function useRegister() {
  const ctx = useContext(RegisterContext);
  if (!ctx) throw new Error("useRegister must be used within <RegisterProvider>");
  return ctx;
}

export const RegisterProvider = ({ children }: { children: ReactNode }) => {
  const [register, setRegister] = useState<RegisterState>({
    cost: 10,
    qty: 0,
    costUnit: 0,
  });

  return (
    <RegisterContext.Provider value={{ register, setRegister }}>
      {children}
    </RegisterContext.Provider>
  );
};
