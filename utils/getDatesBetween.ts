export const getDatesBetween = (from: Date, to: Date) => {
    const dates = [];
    let currentDate = new Date(from);
    const lastDate = new Date(to);
    while (currentDate <= lastDate) {
        dates.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates
}