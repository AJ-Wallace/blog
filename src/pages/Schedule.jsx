function Schedule(){

    // Create loop functions to build the table and format
    var tableMap = [['Sun','Mon','Tues','Wed','Thurs','Fri','Sat'],
                    ['0500','','','','','','',''],
                    ['0600','g','g','','','g','g',''],
                    ['0700','g','g','','','g','g',''],
                    ['0800','g','g','','','g','g',''],
                    ['0900','g','g','','','g','g',''],
                    ['1000','g','g','','','g','g',''],
                    ['1100','g','g','','','g','g',''],
                    ['1200','g','g','','','g','g',''],
                    ['1300','g','g','','','g','g',''],
                    ['1400','g','g','','','g','g',''],
                    ['1500','g','g','','','g','',''],
                    ['1600','g','g','','','g','',''],
                    ['1700','','','','','','','']];

    return(
        <div className="flex flex-col items-center">
            <p>Schedule</p>
            <table>
                <tr>
                </tr>
            </table>
        </div>
    );
}

export default Schedule;