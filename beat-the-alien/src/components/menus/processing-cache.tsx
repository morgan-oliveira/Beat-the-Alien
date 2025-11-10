function Processing() {
  return (
    <div>
      <div className="space-y-2 font-bold">
        <h2>This is the core of your computer: The Processor.</h2>
        <h3>You are calculating 0 ISP (Instructions per second)</h3>
        <h3>Your processor is operating at 0 Hz</h3>
      </div>
      <div className="flex flex-row justify-center-safe space-x-5 m-5">
        <button>
          Increase clock frequency <br /> 
          Costs 0 bytes
        </button>
        <button>
            Unlock Cache L0 <br />
            Costs 0 bytes
        </button>
      </div>
    </div>
  );
}
export default Processing;
