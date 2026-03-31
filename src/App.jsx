import Hello from "./components/Hello";
import Gig from "./components/Gig";
import makersLogo from "./assets/Makers-Logo.png";
import "./App.css";

function App() {
  return (
    <>
      <Hello name="Gig Listings" />
      <img className="logo" src={makersLogo}></img>
      <Gig/>
    </>
  );
}

export default App;
