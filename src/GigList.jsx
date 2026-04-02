// @ts-nocheck
import { useState } from "react";
import Gig from "./components/Gig";
import {gigsData }from "../gigsData"



export const GigList = () => {
    //Use state to in memory copy of gigData with favourite field added and initialised to false
    const [gigs, setGigs] = useState(
    gigsData.map((gig) => ({...gig, isFavourited:false,}))
    )

  //handle favourtie toggle event - no need for state now since isFavourites field added to gig object in memory
  //need to update this field when button toggled in GigListing using id of gig update originates from
  const handleToggleFavourite = (id) => {
    setGigs(gigs.map((gig) => gig.id === id ? {...gig, isFavourited: !gig.isFavourited}: gig));
  };

   //sort gigs to order favourite first - coerce boolean value to number in order to compare
  const sortedGigs = [...gigs].sort((gigA, gigB) => Number(gigB.isFavourited) - Number(gigA.isFavourited));
  return (
        <div className="gig-container">
        {sortedGigs.map((gig) => (
          <Gig key={gig.id} 
          {...gig}
          onToggleFavourites={handleToggleFavourite} />
          ))}
        </div>


  )
}
