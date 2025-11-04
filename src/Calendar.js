import React, { useState } from "react";
import dayjs from "dayjs";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Calendar = () => {
  const events = [ 
    {
      date: "2025-11-04",
      startTime: "00:00",
      endTime: "01:30",
      color: "#f6be23",
      title: "Daily Standup"
    },
    {
      date: "2025-11-05",
      startTime: "00:00",
      endTime: "01:30",
      color: "#f6be23",
      title: "Daily Standup"
    },
    {
      date: "2025-11-12",
      startTime: "04:30",
      endTime: "07:30",
      color: "#f6501e",
      title: "Weekly Catchup"
    },
  ];

  const today = dayjs();

  const [curMon, setCurMon] = useState(dayjs());

  const days = curMon.daysInMonth();
  const firstDay = curMon.startOf("month").day();

  const dates = [];
  for (let i = 0; i < firstDay; i++) dates.push(null);
  for (let i = 1; i <= days; i++)
    dates.push(dayjs(new Date(curMon.year(), curMon.month(), i)));

  while (dates.length % 7 !== 0) dates.push(null);

  const prevMonth = () => setCurMon(curMon.subtract(1, "month"));
  const nextMonth = () => setCurMon(curMon.add(1, "month"));

  const getEvent = (date) => {
    if (!date) return null;
    return events.filter((e) => dayjs(e.date).isSame(date, "day"));
  };

  
  const todayEvent = getEvent(today);


  return (
    <div className="calendar">
      <div className="calContainer">
        <div className="calToday" style={{background: todayEvent.length >0 ? todayEvent[0].color : "#fff"}}>
          <h1>Today</h1>
          <h1 className="todayDate">
            {today.format("DD")}
          </h1>
          <h1 className="todayDay">
            {today.format("dddd")}
          </h1>
          {todayEvent.length>0 && (<div className="todayEvents"><h3><u>Events :</u><br/><br/> </h3><span>{todayEvent[0].title}&nbsp;&nbsp;{todayEvent[0].startTime} - {todayEvent[0].endTime}</span></div>)}
        </div>
        <div className="cal">
          <div className="calHeader">
            <button onClick={prevMonth} className="preBtn">
              <FaArrowLeft /> Prev
            </button>
            <div className="calHead">
              <span>{curMon.format("MMMM YYYY")}</span>
              <span>{today.format("DD MMM YYYY")}</span>
            </div>
            <button onClick={nextMonth} className="nextBtn">
              Next <FaArrowRight />
            </button>
          </div>

          <div className="calBody">
            <div className="weekDays" >
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>
            <div className="dates">
              {dates.map((date, i) => (
                <div key={i} className={`cell ${date === null ? "empty" : ""}`}>
                  {date ? date.date() : ""}
                  {date &&
                    getEvent(date).map((event, idx) => (
                      <span key={idx} className="event" style={{ backgroundColor: event.color }}>
                        {event.title}
                      </span>
                    ))
                  }
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
