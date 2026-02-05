import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useEffect , useState} from 'react';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import Countdown from 'react-countdown';

dayjs.extend(utc);
dayjs.extend(timezone);

function LiveDash(){

    var liveStatus = false;
    var [newTimestamp, setTimestamp] = useState(null);

    const getTimeDiff = (day) => {
        var schedule = [0, 1, 4, 5];
        var daysDiff = 0;

        // Get days left
        if(schedule.includes(day) && dayjs().get('hour') > 6){
            var idx = schedule.indexOf(day);
            idx ++;
            daysDiff ++;
        }

        while(!schedule.includes(day)){
            day ++;
            daysDiff ++;
        }

        var currDate = new Date();

        currDate.setDate(currDate.getDate() + daysDiff);

        const year = currDate.getFullYear();
        const month = String(currDate.getMonth() + 1).padStart(2,'0');
        const date = String(currDate.getDate()).padStart(2,'0');

        setTimestamp(`${year}-${month}-${date}T06:00:00`);
    };

    // COnfigure Youtube Data API v3 to get the data about the liveStream, configure the OAuth2.0 stuff
    const checkLiveStatus = async () => {
    };

    useEffect(() => {
        // Convert all of this to the day.js+tz plugin for constant AWST stuff
        // need to set time to be in AWST rather than UTC+8 for all users regardless of location
        var day = dayjs().tz('Australia/Perth').get('day');

        // Get the time and then start a count down for the duration between load and stream
        getTimeDiff(day);
        checkLiveStatus();
    }, []);

    return(
        <div className="flex flex-col items-center">
            <nav><Link to='/schedule'>Schedule</Link></nav>
            {liveStatus === false ? <p>⚫️ OFFLINE ⚫️</p> : <p>🔴 LIVE NOW 🔴</p>}
            <p>Next Stream Starts:</p>
            {newTimestamp && <Countdown date={newTimestamp}  />}
        </div>
    );
}

export default LiveDash;