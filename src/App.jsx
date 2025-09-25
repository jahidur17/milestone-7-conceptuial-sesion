import './App.css'
import Footer from './component/Footer'
import Navbar from './component/Navbar'
import { Suspense, useState } from 'react'
import Toggles_Btns from './component/Toggles_Btns'
import IssusManagement from './component/IssusManagement'
import CountBox from './component/CountBox'

const fetchIssue = async () => {
  const result = await fetch("/data.json");
  return result.json()
}



function App() {

  const fetchPromise = fetchIssue();
  
 const [toggleStatus, setToggleStatus] = useState("All")
 console.log(toggleStatus);
  return (
    <>
      <div>
        <Navbar></Navbar>
        <CountBox></CountBox>
        {/* toogle button */}
        <Toggles_Btns
          setToggleStatus={setToggleStatus}
          toggleStatus={toggleStatus}
        ></Toggles_Btns>
        <Suspense fallback={"loading..."}>
          <IssusManagement fetchPromise={fetchPromise}></IssusManagement>
        </Suspense>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App
