import "../App.css";
import { useUnit } from "../state/hooks/UnitContext";

function MainPage() {
  const { bytes, setBytes, mainBtn, currentUnit, mainBtnUnit } = useUnit();

  return (
    <>
      <div className="flex-col space-y-2 font-bold">
        <h2>Beat the Alien!</h2>
        <h3>
          A crazy Alien came down and said he'd be busting Earth open in one
          month.
        </h3>
        <h3>
          They have crazy tech, so we must increase our computational power.
        </h3>
        <h4>
          You have {bytes.value} {currentUnit}{" "}
        </h4>
        <button
          onClick={() =>
            setBytes((prev: any) => ({ ...prev, value: prev.value + mainBtn.value }))
          }
        >
          Click here to gain {mainBtn.value} {mainBtnUnit}
        </button>
      </div>
    </>
  );
}

export default MainPage;
