import Hello from "./components/Hello";
import Gig from "./components/Gig";
import makersLogo from "./assets/Makers-Logo.png";
import "./App.css";

const gigs = [

    {
        id: 1,
        name: "Gorillaz",
        description: "The Mountain Tour",
        date: '2026-03-28',
        location: "Nottingham, Motorpoint Arena",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/61/Gorillaz.jpg"

    },
    {
        id: 2,
        name: "Lilly Allen",
        description: "Mighty Hoopla",
        date: '2026-04-30',
        location:"Brockwell Park",
        image: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Festival_des_Vieilles_Charrues_2014_-_Lily_Allen_-_014.jpg"
    },
    {
        id:3,
        name: "The Cult",
        description: "Electric Tour",
        date: "2026-06-30",
        location: "Nottingham, Royal Concert Hall",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Cult_2012-05-25_03.JPG"
    },
    {
        id:5,
        name: "Fleetfoxes",
        description: "Myconos Tour",
        date: "2026-03-24",
        location: "Birmingham NEC",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Fleet_Foxes_Coachella_2.jpg"

    }
]

function App() {
  return (
    <>
      <Hello name="Gig Listings" />

      {/* <img className="logo" src={makersLogo}></img> */}
      <div className="gig-container">
        {gigs.map((gig) => (
          <Gig key={gig.id} {...gig} />
          ))}
        </div>
    </>
  );
}

export default App;
