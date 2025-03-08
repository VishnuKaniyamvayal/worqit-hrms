/*
    get the date as param
    also shift?

    get all the shifts
        ex: morning, night (2)

    run through the shift.
        selects morning
        get all the users in the morning shift for the date
        get all the punches for the date
        for all people check the first punch last punch and create attendance record and update it in one query after processing
        *********************
        for night shifts span over next day take all the punches from today after the shift timing and nextday after

*/