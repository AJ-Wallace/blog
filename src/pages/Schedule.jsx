import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Schedule(){

    // Create loop functions to build the table and format
    var tableMap = [[' ','Sun','Mon','Tues','Wed','Thurs','Fri','Sat'],
                    ['0500',' ',' ',' ',' ',' ',' ',' '],
                    ['0600','g','g',' ',' ','g','g',' '],
                    ['0700','g','g',' ',' ','g','g',' '],
                    ['0800','g','g',' ',' ','g','g',' '],
                    ['0900','g','g',' ',' ','g','g',' '],
                    ['1000','g','g',' ',' ','g','g',' '],
                    ['1100','g','g',' ',' ','g','g',' '],
                    ['1200','g','g',' ',' ','g','g',' '],
                    ['1300','g','g',' ',' ','g','g',' '],
                    ['1400','g','g',' ',' ','g','g',' '],
                    ['1500','g','g',' ',' ','g',' ',' '],
                    ['1600','g','g',' ',' ','g',' ',' '],
                    ['1700',' ',' ',' ',' ',' ',' ',' ']];

    const buildTable = () => {
        return(
            <table>
                <tbody>
                    {tableMap.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                                <td key={cellIndex} className={`border-2 w-15 h-5 ${cell === 'g' ? 'bg-green-500' : 'bg-white'}`}>
                                    {cell === 'g' ? ' ' : cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    }

    return(
        <div className="flex flex-col items-center">
            <h1>Schedule</h1>
            <p>Green means live time</p>
            {buildTable()}
            <nav><Link to='/'>Back to Homepage</Link></nav>
        </div>
    );
}

export default Schedule;