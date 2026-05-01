import React from "react";
import {useSelector,useDispatch} from "react-redux"
import { bookingsActions } from "../ReduxStore/BookingsSlice";
import { deleteBookingInDatabase } from "../ReduxStore/BookingsSlice";
import "./CartPage.css"
import { FaTrash } from "react-icons/fa";

const CartPage = () => {

    const bookingsData = useSelector((state) => state.bookings.bookingsArray);
    const user = useSelector((state) => state.auth.email)
    const dispatch = useDispatch();
    const filteredBookingsData = bookingsData.filter((booking) => 
        {if(booking.status === "confirmed" && booking.user === user){
               return booking;
        }})
        
    let totalPrice = 0;
    filteredBookingsData.forEach((booking) => {
        totalPrice += booking.price;
    })

    const deleteBookingHandler = (bookingId) => {

        dispatch(bookingsActions.deleteBooking(bookingId));
        dispatch(deleteBookingInDatabase(bookingId));
    }

    return (
        <div className="cart-page-div">
            <h1 className="cart-page-heading">Cart</h1>
            <div className="cart-ul-div">
            <ul className="cart-ul">
                { filteredBookingsData.map((booking) => (

                    <li className="cart-li" key={booking.id}>
                        {/* <img src={booking.imageUrl} alt={booking.hotelName} style={{width:"200px", height:"150px", objectFit:"cover"}} /> */}
                        <h2 className="cart-hotel-name">{booking.hotelName}</h2>
                        <p>Price: ${booking.price}</p>
                        <p>Pin Code: {booking.pincode}</p>
                        <p>City: {booking.city}</p>
                        <p>User: {booking.user}</p>
                        <p>Guests: {booking.guests}</p>
                        <p>Check-in: {booking.checkinDate}</p>
                        <p>Check-out: {booking.checkoutDate}</p>
                       <label className="cart-delete-btn-label" htmlFor="cart-delete-btn">remove : </label>
                        <button id="cart-delete-btn" onClick={() => deleteBookingHandler(booking.id)}>
                        <FaTrash />
                        </button>
                     </li>
                ))
                }
            </ul>
            </div>
            <div>
                <p className="cart-value">Total Cart Value : ${totalPrice}</p>
                <button className="buy">Buy Order</button>
            </div>
        </div>
    )
}

export default CartPage;