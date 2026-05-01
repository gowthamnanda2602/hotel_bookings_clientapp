import React,{useState,useEffect} from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { postBookingToDatabase } from "../ReduxStore/BookingsSlice";
import { fetchHotelsFromDatabase } from "../ReduxStore/HotelsListSlice";
import "./HotelBookingFormPage.css"

const HotelBookingFormPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const hotelsArray = useSelector((state) => state.hotelsList.hotelsArray);
    const auth = useSelector((state) => state.auth);
    const [guests, setGuests] = useState(1);
    const [checkinDate, setCheckinDate] = useState("");
    const [checkoutDate, setCheckoutDate] = useState("");

  // Fixed  ID type issue
  const hotelDetails = hotelsArray?.find(
    (hotel) => String(hotel.id) === id
  );

  // Prevent crash on refresh
  if (!hotelDetails) {
    return <p>Loading hotel details...</p>;
  }

    const bookingFormSubmitHandler = (e) => {
        e.preventDefault();
        if (!checkinDate || !checkoutDate  ) {
            alert("Please enter both check-in and check-out dates.");
            return;
        }
        if (new Date(checkinDate) >= new Date(checkoutDate)) {
            alert("Check-out date must be after check-in date.");
            return;
        }

       const bookingData = {
        hotelName: hotelDetails.hotelName,
        price: hotelDetails.price,
        pincode: hotelDetails.pincode,
        city: hotelDetails.city,
        imageUrl: hotelDetails.imageUrl,
        user: auth.email,
        guests,
        checkinDate,
        checkoutDate,
        status: "pending"
         };
         dispatch(postBookingToDatabase(bookingData));
          setGuests(1);
          setCheckinDate("");
          setCheckoutDate("");
    };


    return (
        <div>
        <h1 className="booking-form-heading">ENTER DETAILS</h1>
            <div className="booking-form-div">
            <img className="booking-form-img" src={hotelDetails.imageUrl} alt={hotelDetails.hotelName} /> 
            <div className="booking-form-hotel-details">
            <p className="booking-form-hotel-name">{hotelDetails.hotelName}</p>
            <p>Price: ${hotelDetails.price}</p>
            <p>Pin Code: {hotelDetails.pincode}</p>
            <p>City: {hotelDetails.city}</p>
        </div>
        <form className="booking-form" onSubmit={bookingFormSubmitHandler}>
             <div className="input-guests-div">
            <label className="guests-label" htmlFor="guests">Number of Guests :</label>
            <input type="number" id="guests" value={guests} onChange={(e) => setGuests(e.target.value)} name="guests" min="1" max="4" />
            </div>
            <div className="input-checkin-div">
            <label htmlFor="checkin">Check-in Date :</label>
            <input type="date" id="checkin" value={checkinDate} onChange={(e) => setCheckinDate(e.target.value)} name="checkin" />
            </div>
            <div className="input-checkout-div">
            <label className="checkout-label" htmlFor="checkout">Check-out Date :</label>
            <input type="date" id="checkout" value={checkoutDate} onChange={(e) => setCheckoutDate(e.target.value)} name="checkout" />
            </div>
            <button className="booking-form-btn" type="submit">Book Now</button>
        </form>
        </div>
        </div>
    );
};

export default HotelBookingFormPage;