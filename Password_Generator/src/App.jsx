import './App.css'
import react, { useCallback, useEffect, useRef, useState } from 'react'


let App = () => {
  let [password, setPassword] = useState('');
  let [length, setLength] = useState(8);
  let [number, setNumber] = useState(false);
  let [character, setCharacter] = useState(false);
  let paswordReference = useRef(null);

  let passworGenerator = useCallback(() => {
    let alphabets = '';
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += '0123456789';
    if (character) str += '!@#$%^&*-_+=[]{}~`';
    for (let i = 0; i <= length; i++) {
      let randomCharacter = Math.floor(Math.random() * str.length + 1);
      alphabets += str.charAt(randomCharacter);
    };
    setPassword(alphabets);
  }, [length, number, character, setPassword]);

  let copyPassword = useCallback(() => {
    paswordReference.current?.select();
    paswordReference.current?.setSelectionRange(0, 20);
    window.navigator.clipboard.writeText(password);
  }, [password]);


  useEffect(() => {
    passworGenerator()
  }, [length, number, character, passworGenerator]);

  return (
    <>

      <main className="flex items-center justify-center  py-4">
        <section
          className="w-full max-w-lg p-4 sm:p-8 bg-white rounded-3xl shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl"
          aria-labelledby="password-generator-title"
        >
          <h2
            id="password-generator-title"
            className="text-4xl font-extrabold text-gray-900 mb-6 text-center tracking-tight"
          >
            Password Generator
          </h2>

          <section className="space-y-5" aria-label="Password generator controls">

            <div>
              <label
                htmlFor="input-text"
                className="block mb-2 text-lg font-semibold text-gray-700"
              >
                Generated Password
              </label>
              <div className="relative">
                <input
                  value={password}
                  ref={paswordReference}
                  readOnly
                  id="input-text"
                  type="text"
                  placeholder="Your password will appear here..."
                  className="w-full rounded-xl border border-gray-300 px-5 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:border-indigo-400 transition duration-200"
                />
                <button
                  type="button"
                  onClick={copyPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-indigo-500 transition"
                  aria-label="Copy to clipboard"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </div>


            <div>
              <label
                htmlFor="length-slider"
                className="flex justify-between mb-2 text-lg font-semibold text-gray-700"
              >
                <span>Password Length</span>
                <span className="font-mono text-indigo-500">{length}</span>
              </label>
              <input
                id="length-slider"
                type="range"
                min={3}
                max={100}
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              />
            </div>


            <fieldset className="border border-gray-300 rounded-xl p-4 bg-gray-50 shadow-inner">
              <legend className="text-gray-800 font-bold text-lg px-1 text-center">
                Options
              </legend>
              <div className="flex justify-center gap-8 sm:gap-12">
                <label
                  htmlFor="alphabets-checkbox"
                  className="flex items-center space-x-3 cursor-pointer"
                >
                  <input
                    defaultChecked={character}
                    onChange={() => setCharacter(previousvalue => !previousvalue)}
                    id="alphabets-checkbox"
                    type="checkbox"
                    className="w-6 h-6 rounded border-gray-400 text-indigo-500 focus:ring-indigo-400"
                  />
                  <span className="text-gray-800 font-medium select-none">Alphabets</span>
                </label>

                <label
                  htmlFor="numbers-checkbox"
                  className="flex items-center space-x-3 cursor-pointer"
                >
                  <input
                    defaultChecked={number}
                    onChange={() => setNumber(previousvalue => !previousvalue)}
                    id="numbers-checkbox"
                    type="checkbox"
                    className="w-6 h-6 rounded border-gray-400 text-indigo-500 focus:ring-indigo-400"
                  />
                  <span className="text-gray-800 font-medium select-none">Numbers</span>
                </label>
              </div>
            </fieldset>
          </section>
        </section>
      </main>

    </>
  );
};

export default App
