export type availableCls = {
    availableLeaves: number,
    spanStart: Date,
    spanEnd: Date
}

export const getAvailableCls = (
    no_of_months: number,
    leaves_per_cycle: number,
    joiningDate: Date,
    processingDate: Date = new Date()
): availableCls => {
    // Calculate months passed since joining
    const totalMonthsSinceJoining =
        (processingDate.getFullYear() - joiningDate.getFullYear()) * 12 +
        (processingDate.getMonth() - joiningDate.getMonth());

     // Determine current cycle index
     const cycleIndex = Math.floor(totalMonthsSinceJoining / no_of_months);

     // Cycle start and end dates
    const cycleStart = new Date(joiningDate);
    cycleStart.setMonth(joiningDate.getMonth() + cycleIndex * no_of_months);
    cycleStart.setDate(1); // start of month

    const cycleEnd = new Date(cycleStart);
    cycleEnd.setMonth(cycleStart.getMonth() + no_of_months);
    cycleEnd.setDate(0); // last day of cycle


     // Months passed within current cycle
     const monthsInCurrentCycle =
     (processingDate.getFullYear() - cycleStart.getFullYear()) * 12 +
     (processingDate.getMonth() - cycleStart.getMonth()) + 1;

     // Leaves per month
    const clPerMonth = leaves_per_cycle / no_of_months;


    let availableLeaves = Math.floor(clPerMonth * monthsInCurrentCycle);
    if (availableLeaves > leaves_per_cycle) availableLeaves = leaves_per_cycle;

    return {
        availableLeaves,
        spanStart: cycleStart,
        spanEnd: cycleEnd
    };
}