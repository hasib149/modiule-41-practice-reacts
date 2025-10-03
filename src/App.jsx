import { Suspense } from "react";
import "./App.css";
import Main from "./assets/Component/Main";
import Navbar from "./assets/Component/Navbar/Navbar";

const fetchData = fetch("/pricingData.json").then((res) => res.json());

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Suspense
        fallback={
          <span className="loading loading-spinner text-success"></span>
        }
      >
        <Main fetchData={fetchData}></Main>
      </Suspense>
    </>
  );
}

export default App;
