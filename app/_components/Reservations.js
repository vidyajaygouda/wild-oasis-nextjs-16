import React from 'react'
import DateSelector from './DateSelector'
import ReservationForm from './ReservationForm'
import { getBookedDatesByCabinId, getSettings } from '../_lib/data-service'

async function Reservations({cabin}) {
    const [settings , bookedDates] = await Promise.all([getSettings() , getBookedDatesByCabinId(cabin.id)])
  return (
     <div className="grid grid-cols-2 border border-primary-800 min-h-100">
          <DateSelector settings = {settings} cabin= {cabin} bookedDates= {bookedDates}/>
          <ReservationForm  cabin = {cabin}/>
        </div>
  )
}

export default Reservations