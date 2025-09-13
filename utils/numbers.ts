export function isConvertibleToNumber(str:string) {
    return !isNaN(Number(str));
}


export function getDaysBetween(start: Date, end: Date): number {
    const msPerDay = 1000 * 60 * 60 * 24;
  
    // Normalize to UTC (ignore time-of-day)
    const startUTC = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
    const endUTC = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  
    // Inclusive difference
    return Math.floor((endUTC - startUTC) / msPerDay) + 1;
  }