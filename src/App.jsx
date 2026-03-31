import Hello from "./components/Hello";
import Gig from "./components/Gig";
import makersLogo from "./assets/Makers-Logo.png";
import "./App.css";

function App() {
  return (
    <>
      <Hello name="Gig Listings" />
      <img className="logo" src={makersLogo}></img>
      <Gig name="Fleetfoxes"
        description="Myconos Tour"
        date="2026-03-24"
        time="19:30"
        location="Birmingham NEC"
      />
      <Gig name="The Doors"
        description="Myconos Tour"
        date="2026-03-24"
        time="19:30"
        location="Birmingham NEC"
      />
    </>
  );
}

export default App;
