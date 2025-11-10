import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MenuTab from "./components/menu-tabs.tsx";
import { UnitProvider } from "./state/hooks/UnitContext.tsx";
import { ISPProvider } from "./state/hooks/ISPContext.tsx";
import { RegisterProvider } from "./state/hooks/RegisterContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RegisterProvider>
      <ISPProvider>
        <UnitProvider>
          <MenuTab />
        </UnitProvider>
      </ISPProvider>
    </RegisterProvider>
  </StrictMode>
);
