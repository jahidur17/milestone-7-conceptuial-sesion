import React from "react";

const Card = ({ issue }) => {
  return (
    <div className="shadow-md rounded-md cursor-pointer bg-slate-100 p-4   mt-10 ">
      <div className="">
        <img
          className="w-[80px] h-[80px] rounded-full"
          src={issue.userImg}
          title={issue.requestedBy}
          alt={issue.requestedBy}
        />
        <h2 className="font-semibold text-lg">{issue.requestedBy}</h2>
      </div>
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-[27px]">{issue.subject}</h2>
        <div className="space-x-3">
          <span
            className={`font-semibold py-1 px-2 shadow-md rounded-md ${
              issue.priority == "High"
                ? "text-red-500 bg-red-100"
                : issue.priority == "Medium"
                ? "text-yellow-500 bg-yellow-100"
                : "text-green-500 bg-green-100"
            }`}
          >
            {issue.priority}
          </span>
          <span
            className={`font-semibold py-1 px-2 shadow-md rounded-md ${
              issue.status == "Pending"
                ? "text-red-500 bg-red-100"
                : issue.status == "Submitted"
                ? "text-yellow-500 bg-yellow-100"
                : "text-green-500 bg-green-100"
            }`}
          >
            {issue.status}
          </span>
        </div>
      </div>
      <p className="text-[19px] text-stone-700">{issue.description}</p>
    </div>
  );
};

export default Card;
