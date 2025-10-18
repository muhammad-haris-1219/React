import { useId } from "react";

let InputBox = ({
    label,
    amount,
    onAmountModify,
    amountDisabled,
    choseCurrency = 'usd',
    currencyOptions = [],
    onCurrencyUpdate,
    currencyDisabled,
    icon,
    className
}) => {

    let icomURl = `https://flagsapi.com/${icon}/flat/64.png`;
    let uniqueID = useId();
    return (
        <>
            <section className={`bg-white p-8 rounded-2xl shadow-lg ${className}`}>
                <div className="grid grid-cols-[3fr_1fr] gap-6 items-end">
                    <div className="flex flex-col">
                        <label htmlFor={uniqueID} className="text-gray-700 mb-3 text-base font-semibold">{label}</label>
                        <input
                            id={uniqueID}
                            type="number"
                            placeholder="Enter amount"
                            className="outline-none bg-gray-100 py-3 px-5 rounded-xl border border-gray-400 focus:border-blue-600 focus:ring-blue-600 transition duration-200"
                            value={amount} disabled={amountDisabled}
                            onChange={(e) => onAmountModify && onAmountModify(Number(e.target.value))}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-gray-700 mb-3 text-base font-semibold">Currency Type</label>
                        <div className="flex items-center bg-gray-100 rounded-xl border border-gray-400 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600 transition duration-200 px-3 py-3">
                            <img src={icomURl} alt="icon" className="w-5 h-5 object-contain mr-2"
                            />
                            <select
                                className="bg-transparent text-sm outline-none cursor-pointer w-full"
                                value={choseCurrency}
                                disabled={currencyDisabled}
                                onChange={(e) => onCurrencyUpdate && onCurrencyUpdate(e.target.value)}
                            >
                                {currencyOptions.map((currency) => (
                                    <option key={currency} value={currency}>
                                        {currency}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default InputBox;