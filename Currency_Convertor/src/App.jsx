import { useState } from 'react'
import InputBox from './Components/InputBox';
import useCurrencyDetail from './hooks/AboutCurrency';


let App = () => {

  let [from, setFrom] = useState('kwd');
  let [to, setTo] = useState('pkr');
  let [amount, setAmount] = useState(0);
  let [modifiedAmount, setMOdifiedAmount] = useState(0);

  let currencyDetailed = useCurrencyDetail(from);
  let options = Object.keys(currencyDetailed);

  let swaping = () => {
    setFrom(to);
    setTo(from);
    setAmount(modifiedAmount);
    setMOdifiedAmount(amount);
  };

  let conversion = () => {
    setMOdifiedAmount(amount * currencyDetailed[to]);
  };

  return (
    <>
      <div className="fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
          }}
        />
        <main className="relative z-10 w-full h-full flex items-center justify-center px-4 py-6">
          <section className="w-full max-w-xl">
            <article className="w-full bg-white/30 backdrop-blur-sm border border-gray-300 rounded-xl p-4 sm:p-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  conversion();
                }}
              >
                <fieldset className="w-full mb-4">
                  <legend className="sr-only">Convert from</legend>
                  <InputBox
                    label="From"
                    icon={from.slice(0, 2).toUpperCase()}
                    amount={amount}
                    onAmountModify={(amount) => setAmount(amount)}
                    currencyOptions={options}
                    choseCurrency={from}
                    onCurrencyUpdate={(currency) => setFrom(currency)}
                  />
                </fieldset>
                <div className="relative w-full h-10 my-4 flex items-center justify-center">
                  <button
                    type="button"
                    aria-label="Swap currencies"
                    className="border-2 border-white rounded-md bg-blue-600 text-white px-3 py-1 text-sm"
                    onClick={swaping}  >
                    Swap
                  </button>
                </div>
                <fieldset className="w-full mb-6">
                  <legend className="sr-only">Convert to</legend>
                  <InputBox
                    label="To"
                    icon={to.slice(0, 2).toUpperCase()}
                    amount={modifiedAmount}
                    amountDisabled
                    onAmountModify={(modifiedAmount) => setMOdifiedAmount(modifiedAmount)}
                    currencyOptions={options}
                    onCurrencyUpdate={(currency) => setTo(currency)}
                    choseCurrency={to}
                  />
                </fieldset>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white text-sm sm:text-base px-4 py-3 rounded-lg transition duration-200 hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer" >
                  Convert {from.toUpperCase()} to {to.toUpperCase()}
                </button>
              </form>
            </article>
          </section>
        </main>
      </div>
    </>
  );
}

export default App
