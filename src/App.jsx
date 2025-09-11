

import "./App.css";
import Navbar from "./component/Navbar";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="app-container">
      {/* <h3>Welcome to MyStore</h3> */}
      <Navbar />
      <Outlet />
    </div>
  );
}

export default App;
