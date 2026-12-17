import langFr from '../lang/fr.json';

const __ = (key: string) => {
    return (
        (key in langFr) ? 
        (langFr as Record<string, string>)[key] : 
        key
    );
}

const parsePrice = (decimalPrice: number|undefined): string => {
    return (
        `${parseInt(
            (decimalPrice ?? 0).toString(), 
            10
        )}€`
    );
}

export const String = {
    __,
    parsePrice,
}
