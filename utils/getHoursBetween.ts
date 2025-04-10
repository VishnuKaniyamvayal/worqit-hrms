export function getHoursBetween(startTime: string, endTime: string) {
    // Parse the time strings into hours, minutes, and seconds
    const [startHours, startMinutes, startSeconds] = startTime.split(':').map(Number);
    const [endHours, endMinutes, endSeconds] = endTime.split(':').map(Number);

    // Convert both times to total seconds
    const startTotalSeconds = startHours * 3600 + startMinutes * 60 + startSeconds;
    const endTotalSeconds = endHours * 3600 + endMinutes * 60 + endSeconds;

    // Calculate the difference in seconds
    let diffSeconds = endTotalSeconds - startTotalSeconds;

    // If the difference is negative, it means the end time is on the next day
    if (diffSeconds < 0) {
        diffSeconds += 24 * 3600; // Add 24 hours in seconds
    }

    // Convert back to hours, minutes, and seconds
    const hours = Math.floor(diffSeconds / 3600);
    diffSeconds %= 3600;
    const minutes = Math.floor(diffSeconds / 60);
    const seconds = diffSeconds % 60;

    // Format the result
    let res = `${hours} hours `;
    if (minutes > 0) {
        res += `${minutes} minutes`
    }
    if (seconds > 0) {
        res += `and ${seconds} minutes`
    }

    return res
}

export function getHoursBetweenStrings(startTime: string, endTime: string) {
    // Parse the time strings
    const [startHours, startMinutes, startSeconds] = startTime.split(':').map(Number);
    const [endHours, endMinutes, endSeconds] = endTime.split(':').map(Number);

    // Convert everything to seconds
    const startTotalSeconds = startHours * 3600 + startMinutes * 60 + startSeconds;
    const endTotalSeconds = endHours * 3600 + endMinutes * 60 + endSeconds;

    // Calculate difference in seconds
    let diffSeconds = endTotalSeconds - startTotalSeconds;

    // Handle case when end time is on the next day
    if (diffSeconds < 0) {
        diffSeconds += 24 * 3600; // Add a full day in seconds
    }

    // Convert back to hours (with decimal points)
    const diffHours = diffSeconds / 3600;

    return diffHours;
}
