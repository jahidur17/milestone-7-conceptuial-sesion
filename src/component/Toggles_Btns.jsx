import React from 'react';


const Toggles_Btns = ({setToggleStatus, toggleStatus}) => {

    const btns = ["All", "Pending", " Submitted", "Reviewed"];

    return (
      <div className="text-right mb-3 max-w-[1200px] mx-auto">


        {
            btns.map((btn, ind) =>{
                // console.log(btn,ind);
                return (
                  <button
                  key={ind}
                    className={`toggle-btn ${ind == 0 && "rounded-l-md"} ${ind == btns.length-1 && "rounded-r-md"} ${
                      toggleStatus == btn && "!bg-purple-500 !text-white"
                    }`}
                    onClick={() => setToggleStatus(btn)}
                  >
                    {btn}
                  </button>
                );
            })
        }

        {/* <button
          className={`toggle-btn rounded-l-md ${
            toggleStatus == "All" && "!bg-purple-500 !text-white"
          }`}
          onClick={() => setToggleStatus("All")}
        >
          All
        </button>
        <button
          className={`toggle-btn ${
            toggleStatus == "pending" && "!bg-purple-500 !text-white"
          }`}
          onClick={() => setToggleStatus("pending")}
        >
          pending
        </button>
        <button
          className={`toggle-btn ${
            toggleStatus == "Submitted" && "!bg-purple-500 !text-white"
          }`}
          onClick={() => setToggleStatus("Submitted")}
        >
          Submitted
        </button>
        <button
          className={`toggle-btn rounded-r-md ${
            toggleStatus == "Reviewed" && "!bg-purple-500 !text-white"
          }`}
          onClick={() => setToggleStatus("Reviewed")}
        >
          Reviewed
        </button> */}
      </div>
    );
};

export default Toggles_Btns;