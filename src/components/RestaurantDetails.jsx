import React from "react";

function ReactaurantDetails() {
    let {id}=useParams();
    console.log(id , "id");
    
    
  return <div>Restaurant Details</div>;
}   
export default ReactaurantDetails;