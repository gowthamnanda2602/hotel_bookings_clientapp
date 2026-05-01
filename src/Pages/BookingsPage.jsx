import React from 'react'
import { useSelector } from 'react-redux';
import "./BookingsPage.css"

const BookingsPage = () => {

    const auth = useSelector((state) => state.auth);
    const bookingsArray = useSelector((state) => state.bookings.bookingsArray);
    const userBookings = bookingsArray.filter((booking) => booking.user === auth.email)

  return (
    <div>
        <h1 className='bookings-list-heading'>Your Bookings</h1>

        {userBookings.length === 0 ? (
            <p className='no-bookings'>You have no bookings...</p>
        ) : (
            <ul className="bookings-list-ul">
                {userBookings.map((booking) => (
                    <li className='bookings-list-li' key={booking.id}>
                      <div>
                      <img className='booking-hotel-img' src={booking.imageUrl} alt={booking.hotelName} />
                      </div>
                        <div className='booking-hotel-details'>
                        <h2>{booking.hotelName}</h2>
                        <p>Price: ${booking.price}</p>
                        <p>Pin Code: {booking.pincode}</p>
                        <p>City: {booking.city}</p>         
                        </div>
                        <div className='user-booking-details'>
                        <p>User: {booking.user}</p>
                        <p>Guests: {booking.guests}</p>
                        <p>Check-in: {booking.checkinDate}</p>
                        <p>Check-out: {booking.checkoutDate}</p>
                        <p>Status: {booking.status}</p>
                        </div>
                    </li>
                ))}
            </ul>
        )}
    </div>
  )
}

export default BookingsPage