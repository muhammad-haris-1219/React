import { useEffect, useState } from 'react';

let useCurrencyDetail = (currency) => {
    let [currencyData, setcurrencyData] = useState(0);
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
            .then((data) => data.json())
            .then((data) => setcurrencyData(data[currency]));
    }, [currency]);
    return currencyData;
};

export default useCurrencyDetail;