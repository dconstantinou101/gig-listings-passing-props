// @ts-nocheck
import "./gig.css";
import { useState } from "react"
import { FaStar, FaRegStar } from "react-icons/fa";
const Gig = ({
      id,
      image,
      name,
      description,
      date,
      location,
      isFavourited,
      onToggleFavourites,

}) => {
 
  


  return (
    <div className="gig-card">
      

      <img
        className="logo"
        src={image}
        alt="Band performing live"
      />
      <div className="gig-card-content">
         <h3>{name}</h3>
        <p>{description}</p>
        <p className="gig-date">{date}</p>
        <p className="gig-location">{location}</p>
        <button onClick={()=>onToggleFavourites(id)}>
          {isFavourited? <FaStar color="gold"/> : <FaRegStar />}
        </button>

      </div>
       
    </div>
  );
};

export default Gig;

