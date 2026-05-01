import React from "react";
import { useSelector } from "react-redux";
import HotelsList from "../Components/HotelsList";
import "./HotelsListingPage.css"

const HotelsListingPage = () => {

    const hotelsArray = useSelector((state) => state.hotelsList.hotelsArray);
    
    return (
        <div>
            <h1 className="hotels-list-heading">Hotels List</h1>
            <ul className="hotels-list-ul">
                {hotelsArray.map((hotel) => (
                    <HotelsList key={hotel.id}
                        id={hotel.id}
                        hotelName={hotel.hotelName}
                        price={hotel.price}
                        pincode={hotel.pincode}
                        city={hotel.city}
                        imageUrl={hotel.imageUrl}
                    />
                ))}
            </ul>
        </div>
    );
};

export default HotelsListingPage;