function Memory() {
  return (
    <div className="flex flex-col space-y-5">
      <div className="flex-col space-y-2 font-bold mb-100'">
        <h2>This is the memory module of your computer.</h2>
        <h3>You have 0 bytes of memory, operating at 0 Hz</h3>
      </div>
      <div className="flex flex-row justify-center-safe space-x-10">
        <button>
            Buy a new RAM module <br />
            Costs 0 bytes
        </button> 
        <button>
            Increase memory frequency <br />
            Costs 0 bytes
        </button>
      </div>
    </div>
  );
}

export default Memory;
