import React, { use, useState } from 'react';
import CountBox from './CountBox';
import Card from './Card';

const IssusManagement = ({ fetchPromise }) => {

    const initialData = use(fetchPromise);
    // console.log(initialData);
    const [data, setData] = useState(initialData);
    console.log(data);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px]max-w[1200px] mx-auto space-x-4">

       
     {data.map((issue,ind) => {
        // console.log(issue);
        return (
          <Card key={ind} issue={issue}></Card>
          
        );
    
      })}
    </div>
    
  );
};

export default IssusManagement;