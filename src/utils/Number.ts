import type { CurrencyDisplay, CurrencyStyle } from "../types"

const toCurrency = (
    amount: number, 
    style: CurrencyStyle = 'currency',
    currency: string = 'XOF', 
    currencyDisplay: CurrencyDisplay = 'code',
) => {
    return (
        Intl.NumberFormat(undefined, {
            style,
            currency,
            currencyDisplay,
        }).format(amount))
}

export const Number = {
    toCurrency,
}