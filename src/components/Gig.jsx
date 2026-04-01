import "./gig.css";
import { useState } from "react"
import { FaStar, FaRegStar } from "react-icons/fa";
const Gig = (props) => {
  const [isFavourited, setIsFavourited] = useState(false);

  const handleFavouriteClick = () => {
    setIsFavourited((!isFavourited));
    console.log(isFavourited)
  };


  return (
    <div className="gig-card">
      

      <img
        className="logo"
        src={props.image}
        alt="Band performing live"
      />
      <div className="gig-card-content">
         <h3>{props.name}</h3>
        <p>{props.description}</p>
        <p className="gig-date">{props.date}</p>
        <p className="gig-location">{props.location}</p>
        <button onClick={handleFavouriteClick}>{isFavourited? <FaStar color="gold"/> : <FaRegStar />}</button>

      </div>
       
    </div>
  );
};

export default Gig;

