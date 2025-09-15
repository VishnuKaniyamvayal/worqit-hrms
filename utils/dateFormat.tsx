const getPostfix = (number: number) => {
    // get the last digit
    const last_digit = number % 10
    if (last_digit == 1) {
        return "'st"
    }
    else if (last_digit == 2) {
        return "'nd"
    }
    else if (last_digit == 3) {
        return "'rd"
    }

    return "'th"
}

export const formatDate = (input: Date) => {
    const date = new Date(input)
    const day = date.toLocaleString("en-US", { day: "numeric" })
    const month = date.toLocaleString("en-US", { month: "short" })
    const year = date.toLocaleString("en-US", { year: "numeric" })
  
    return `${day}${getPostfix(Number(day))} ${month}, ${year}`
}

export function isValidDate(dateString:string) {
    const date = new Date(dateString);
    return !isNaN(date.getTime());
}