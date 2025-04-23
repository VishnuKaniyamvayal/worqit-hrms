export type availableCls = {
    availableLeaves: number,
    spanStart: Date,
    spanEnd: Date
}

export const getAvailableCls = (
    no_of_months: number,
    leaves_per_unit: number,
    processingDate: Date = new Date()
): availableCls => {
    const year = processingDate.getFullYear();
    const month = processingDate.getMonth();

    // Calculate the start month of the current span
    const spanIndex = Math.floor(month / no_of_months);
    const startMonth = spanIndex * no_of_months;

    // Create the span start and end dates
    const spanStart = new Date(year, startMonth, 1);
    const spanEnd = new Date(year, startMonth + no_of_months, 0);

    // Calculate how many months have passed in the current span
    const monthsPassed =
        processingDate.getFullYear() === spanStart.getFullYear()
            ? processingDate.getMonth() - spanStart.getMonth()
            : (processingDate.getMonth() + 12) - spanStart.getMonth();

    const clPerMonth = leaves_per_unit / no_of_months;

    const availableLeaves = Math.floor(clPerMonth * (monthsPassed + 1)); // +1 because current month is included

    return {
        availableLeaves,
        spanStart,
        spanEnd,
    };
}
