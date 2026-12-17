import type { DateStyle } from "../types";

const getMonthInterval = (startDate: Date, endDate: Date): string => {
    if (!startDate || !endDate) {return '';}

    const startInterval =  styleDate(startDate, 'medium')
    ?.split(' ').slice(1,3).join(' ').replace('.', '');
    
    const endInterval =  styleDate(endDate, 'medium')
    ?.split(' ').slice(1,3).join(' ').replace('.', '');

    return `${startInterval} - ${endInterval}`;
}

const styleDate = (date: Date, style: DateStyle = 'long') => {
    return (
        date ? date.toLocaleDateString(
            'fr', 
            {dateStyle: style}
        ) : null
    )
}

const getMonthList = (date: Date): string[] => {
    return Array(12).fill(0).map((_item, index) => {

        date.setMonth(index);

        const monthString =  date.toLocaleDateString(
            'fr', 
            {dateStyle: 'long'}
        ).split(' ')[1];

        return `${monthString[0].toUpperCase()}${monthString.substring(1,)}`
    })
}

const getMonths = (date: Date): {name: string, value: string}[] => {
    return Array(12).fill(0).map((_item, index) => {
        date.setMonth(index);

        const monthString =  new Intl.DateTimeFormat(
            'fr', {month: 'long'}
        ).format(date);
        
        return {
            name: `${monthString[0].toUpperCase()}${monthString.substring(1,)}`,
            value: new Intl.DateTimeFormat('fr', {month: '2-digit'}).format(date)
        }
    })
}

const getYearList = (length = 50, date: Date, direction = -1): number[] => {
    const startYear = date.getFullYear();
    const yearList = [];
    let currentYear = startYear;

    for (let i = 0; i < length; i++) {
        yearList.unshift(currentYear);
        currentYear = currentYear + direction
    }

    return yearList;
}

export const Date = {
    styleDate,
    getMonthInterval,
    getMonthList,
    getMonths,
    getYearList,
}

