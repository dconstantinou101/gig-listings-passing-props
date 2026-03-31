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
        <p>Gig Description</p>
        <p className="gig-date">Time and date</p>
        <p className="gig-location">Event location</p>

      </div>
       
    </div>
  );
};

export default Gig;

