import "./gig.css";
const Gig = () => {
  return (
    <div className="gig-card">
      

      <img
        className="logo"
        src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Fleet_Foxes_Coachella_2.jpg"
        alt="Band performing live"
      />
      <div className="gig-card-content">
         <h3>Fleetfoxes</h3>
        <p>Myconos Tour</p>
        <p className="gig-date">2026-03-24 at 19:30</p>
        <p className="gig-location">Birmingham NEC</p>

      </div>
       
    </div>
  );
};

export default Gig;

