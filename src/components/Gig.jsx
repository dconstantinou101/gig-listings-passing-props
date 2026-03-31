import "./gig.css";
const Gig = (props) => {
  return (
    <div className="gig-card">
      

      <img
        className="logo"
        src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Fleet_Foxes_Coachella_2.jpg"
        alt="Band performing live"
      />
      <div className="gig-card-content">
         <h3>{props.name}</h3>
        <p>{props.description}</p>
        <p className="gig-date">{props.date} at {props.time}</p>
        <p className="gig-location">{props.location}</p>

      </div>
       
    </div>
  );
};

export default Gig;

