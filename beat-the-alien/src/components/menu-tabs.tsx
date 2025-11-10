import { useState } from "react";
import MainPage from "./main-page";
import Memory from "./menus/memory";
import Processing from "./menus/processing-cache";

const MenuTab = () => {
  const [activeMenu, setActiveMenu] = useState("computing");
  let view: any;
  switch (activeMenu) {
    case "computing":
      view = <MainPage />;
      break;
    case "processing":
      view = <Processing />;
      break;
    case "memory":
      view = <Memory />;
      break;
    default:
      view = <MainPage />;
      break;
  }
  return (
    <div className="flex flex-col h-screen p-8">
      <div className="flex-1 flex-col overflow-hidden">{view}</div>
      <ul className="flex flex-row m-15 space-x-30">
        <li
          className="cursor-pointer border-2 p-2 hover:border-amber-500"
          onClick={() => setActiveMenu("computing")}
        >
          Computation
        </li>
        <li
          className="cursor-pointer border-2 p-2 hover:border-amber-500"
          onClick={() => setActiveMenu("processing")}
        >
          Processing & Cache
        </li>
        <li
          className="cursor-pointer border-2 p-2 hover:border-amber-500"
          onClick={() => setActiveMenu("memory")}
        >
          Memory
        </li>
      </ul>
    </div>
  );
};
export default MenuTab;
