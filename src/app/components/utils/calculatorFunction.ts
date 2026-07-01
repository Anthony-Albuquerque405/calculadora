// utils/calculatorFunction.ts
import { evaluate } from "mathjs";

export function calcularExpressao(expr: string): string {
  try {
    const resultado = evaluate(expr);
    return resultado.toString();
  } catch {
    return "Erro";
  }
}
