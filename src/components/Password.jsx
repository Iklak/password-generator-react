import { useEffect } from "react";
import { useRef } from "react";
import { useCallback } from "react";
import { useState } from "react";

function Password() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charactorAllowed, setCharactorAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const generetPassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghigklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }
    if (charactorAllowed) {
      str += "~!@#$%^&*{}";
    }
    for (let i = 1; i <= length; i++) {
      const ramdomIdx = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(ramdomIdx);
    }
    setPassword(pass);
  }, [length, numberAllowed, charactorAllowed]);

  const passwordRef = useRef();
  const passwordCilpBord = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);
  useEffect(() => {
    generetPassword();
  }, [generetPassword]);
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-slate-800 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-orange-400 mb-6">
          Password Generator
        </h1>

        {/* Password Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Generated Password"
            value={password}
            ref={passwordRef}
            readOnly
            className="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-white outline-none border border-slate-600 focus:border-orange-400"
          />

          <button
            className="px-5 py-3 bg-orange-500 text-white rounded-lg
                     hover:bg-orange-600 active:scale-95 transition-all"
            onClick={passwordCilpBord}
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-6 text-white">
          {/* Length */}
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="6"
              max="50"
              onChange={(e) => {
                setLength(e.target.value);
              }}
              className="cursor-pointer accent-orange-500"
            />
            <label className="text-orange-400">Length: {length}</label>
          </div>

          {/* Numbers */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              className="w-4 h-4 accent-orange-500"
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            <label>Numbers</label>
          </div>

          {/* Characters */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              className="w-4 h-4 accent-orange-500"
              onChange={() => setCharactorAllowed((prev) => !prev)}
            />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Password;
