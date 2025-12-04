import dayjs from "dayjs"

export function FormatMoney(amount){
    return `$${(amount / 100).toFixed(2) }`
}

export function DateFinder(time){
    return `${dayjs(time).format('dddd MMMM D')}`
}