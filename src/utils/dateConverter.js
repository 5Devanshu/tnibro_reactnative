export function formatDateTime(dateString) {
    const date = new Date(dateString);

    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear().toString().slice(-2); // Get last 2 digits of the year
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    // Determine AM or PM
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    // Convert hours to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    return `${day} ${month} ${year} | Time : ${hours}:${minutes} ${ampm}`;
}

export function calculateDays(entryDate, exitDate) {
    const entry = new Date(entryDate);
    const exit = new Date(exitDate);

    // Calculate the difference in milliseconds
    const differenceInTime = exit - entry;

    // If entry and exit date are the same, return 1
    if (entry.toDateString() === exit.toDateString()) {
        return 1;
    }

    // Convert milliseconds to full days and add 2 to include both entry and exit dates
    const differenceInDays = Math.floor(differenceInTime / (1000 * 60 * 60 * 24)) + 2;

    return differenceInDays;
}



