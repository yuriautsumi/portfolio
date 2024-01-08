import DateDiff from "date-diff";

const EMPTY = "";
const PLURAL = "s";
const MONTH = "month";
const YEAR = "year";
const MONTHS_PER_YEAR = 12;

// Experience duration
let roundUp = (x) => { return Math.round(x+0.5) };
let isSingle = (num) => { return (num === 1) ? true : false };
let isZero   = (num) => { return (num === 0) ? true : false };
let getPeriod = (num, period) => { return `${period}${( isSingle(num) ? EMPTY : PLURAL )}` }

export function getDuration(start, stop) {
    var diff = new DateDiff(stop, start);
    const totalMonths = roundUp(diff.months());
    const year = Math.floor(totalMonths/MONTHS_PER_YEAR);
    const month = totalMonths%MONTHS_PER_YEAR;

    let duration = "";
    if (!isZero(year)) {
        duration = duration.concat("", `${year} ${getPeriod(year, YEAR)} `); 
    } 
    if (!isZero(month)) {
        duration = duration.concat("", `${month} ${getPeriod(month, MONTH)} `);
    }
    // console.log("Duration worked: " + duration + "\n" + "Total months worked: " + totalMonths + "\n");
    return duration;
};
