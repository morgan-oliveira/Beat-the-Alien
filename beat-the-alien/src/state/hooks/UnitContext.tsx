import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

import { useISP } from "./ISPContext";
import { useRegister } from "./RegisterContext";

type BytesState = {
  value: number;
  unitIndex: number;
};

type MainBtnState = {
  value: number;
  index: number;
};

type UnitContextType = {
  bytes: BytesState;
  setBytes: React.Dispatch<React.SetStateAction<BytesState>>;
  mainBtn: MainBtnState;
  setMainBtn: React.Dispatch<React.SetStateAction<MainBtnState>>;
  unitDict: string[];
  currentUnit: string;
  mainBtnUnit: string;
};

export const UnitContext = createContext<UnitContextType | null>(null);

export function useUnit() {
  const ctx = useContext(UnitContext);
  if (!ctx) throw new Error("useUnit must be used inside <UnitProvider>");
  return ctx;
}

export const UnitProvider = ({ children }: { children: ReactNode }) => {
  const unitDict = [
    "B","KB","MB","GB","TB","PB","EB","ZB","YB",
    "RB","QB","VB","SB","UB","DB","IB","LB",
    "NB","CB","OB","HB","GgB","JB","CmB","AB",
    "GlB","InfB","GglB"
  ];

  const { ispByteMult } = useISP();
  const { register } = useRegister();

  const [bytes, setBytes] = useState<BytesState>({ value: 0, unitIndex: 0 });
  const [mainBtn, setMainBtn] = useState<MainBtnState>({ value: 1, index: 0 });

  // Normaliza bytes → sobe ou desce unidade automaticamente
  useEffect(() => {
    if (bytes.value >= 1024) {
      setBytes(prev => ({
        value: prev.value / 1024,
        unitIndex: prev.unitIndex + 1,
      }));
    }
    if (bytes.value > 0 && bytes.value < 1) {
      setBytes(prev => ({
        value: prev.value * 1024,
        unitIndex: prev.unitIndex - 1,
      }));
    }
  }, [bytes.value]);

  // Recalcula o preview do botão principal (derivado de register + ISP)
  useEffect(() => {
    setMainBtn(prev => ({
      ...prev,
      value: 1 + register.qty + prev.value * ispByteMult,
    }));
  }, [register.qty, ispByteMult]);

  // Normaliza o botão principal quando chegar a 1024
  useEffect(() => {
    if (mainBtn.value >= 1024) {
      setMainBtn(prev => ({
        value: prev.value / 1024,
        index: prev.index + 1,
      }));
    }
  }, [mainBtn.value]);

  const currentUnit = unitDict[bytes.unitIndex] ?? "?";
  const mainBtnUnit = unitDict[mainBtn.index] ?? "?";


  return (
    <UnitContext.Provider
      value={{
        bytes,
        setBytes,
        mainBtn,
        mainBtnUnit,
        setMainBtn,
        unitDict,
        currentUnit,
      }}
    >
      {children}
    </UnitContext.Provider>
  );
};
