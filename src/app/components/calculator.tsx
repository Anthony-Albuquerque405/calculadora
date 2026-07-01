"use client";

import { JSX, useState } from "react";
import { calcularExpressao } from "./utils/calculatorFunction";

export default function Calculator(): JSX.Element {
  const [input, setInput] = useState<string>("");
  const [resultado, setResultado] = useState<string>("0");

  const handleClick = (value: string): void => {
    setInput((prev) => prev + value);
  };

  const handleCalculate = (): void => {
    const res = calcularExpressao(input);
    setResultado(res);
    setInput(""); // limpa a expressão após calcular
  };

  const handleClear = (): void => {
    setInput("");
    setResultado("0");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-700">
      <form className="border-2 border-gray-300 dark:border-gray-700 rounded-lg p-4 w-72 flex flex-col bg-white dark:bg-gray-800 shadow-md">
        {/* Display */}
        <div className="border-2 border-gray-300 dark:border-gray-600 rounded-md p-2 mb-4 text-right text-xl font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white">
          {input || resultado}
        </div>

        {/* Botões */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            "7",
            "8",
            "9",
            "/",
            "4",
            "5",
            "6",
            "*",
            "1",
            "2",
            "3",
            "-",
            "0",
            ".",
            "=",
            "+",
          ].map((btn) => (
            <button
              key={btn}
              type="button"
              onClick={() =>
                btn === "=" ? handleCalculate() : handleClick(btn)
              }
              className={`py-2 rounded-md font-bold text-white ${
                btn === "="
                  ? "bg-green-500 hover:bg-green-600"
                  : ["+", "-", "*", "/"].includes(btn)
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "bg-gray-700 hover:bg-gray-800"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Botão limpar */}
        <button
          type="button"
          onClick={handleClear}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-md"
        >
          Limpar
        </button>
      </form>
    </div>
  );
}
