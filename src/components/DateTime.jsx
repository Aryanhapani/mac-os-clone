import React from 'react'
import { useState, useEffect } from 'react';


function DateTime() {
      let [date, setDate] = useState(new Date());

  useEffect(() => {
    let timer = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  let formatDate = (date) => {
    let days = [
      'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'
    ];
    let months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    let day = days[date.getDay()];
    let month = months[date.getMonth()];
    let dayNum = date.getDate();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    let formattedTime = hours + ':' + minutes + ' ' + ampm;
    return `${day} ${month} ${dayNum} ${formattedTime}`;
  }

  return <div>{formatDate(date)}</div>;
};
export default DateTime