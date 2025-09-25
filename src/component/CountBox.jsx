import React from 'react';

const CountBox = ({data}) => {
  console.log(data)
    return (
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-3 gap-[20px] my-[60px]">
          <div className="rounded-md p-7 text-white h-[250px] bg-gray-500 flex flex-col justify-center items-center">
            <h2 className="font-bold text-[35px]">pending</h2>
            <p className="font-semibold text-[26px]">0</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-purple-500 flex flex-col justify-center items-center">
            <h2 className="font-bold text-[35px]">Submitted</h2>
            <p className="font-semibold text-[26px]">1</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-teal-500 flex flex-col justify-center items-center">
            <h2 className="font-bold text-[35px]">Reviewed</h2>
            <p className="font-semibold text-[26px]">1</p>
          </div>
        </div>
      </div>
    );
};

export default CountBox;