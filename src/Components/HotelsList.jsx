import React from "react";
import { Link } from "react-router-dom";
import "./HotelsList.css"

const HotelsList = (props) => {

    return (
        <li className="hotels-list-li">
            <div>
            <img className="hotels-list-img" src={props.imageUrl} alt={props.hotelName} />
            </div>
            <div className="hotels-list-details">
            <h2>{props.hotelName}</h2>
            <p>Price: ${props.price}</p>
            <p>Pin Code: {props.pincode}</p>
            <p>City: {props.city}</p>
             <Link className="book-link" to={`/hotels/${props.id}`}>
                Book Now
            </Link>
            </div>
        </li>
    );
};

export default HotelsList;