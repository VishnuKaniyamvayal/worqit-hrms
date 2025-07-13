import { Parser } from 'expr-eval';

/**
 * Safely evaluates a mathematical formula string.
 * @param formula The formula to evaluate, e.g., "BA * 0.4".
 * @param calculatedComponents A Map containing the values of other components, e.g., { 'BA' => 25000 }.
 * @returns The numerical result of the calculation.
 */
export function evaluateFormula(
    formula: string,
    calculatedComponents: Map<string, number>
): number {
    try {
        // Convert the Map of components into a plain object for the library
        const context = Object.fromEntries(calculatedComponents);
        
        // Use the library to parse and evaluate the formula with the given context
        return Parser.evaluate(formula, context);

    } catch (e) {
        console.error(`Could not evaluate formula "${formula}". Ensure all components used in the formula are defined and the syntax is correct:`,);
        console.log(e);
        return 0; // Return 0 if the formula fails for any reason
    }
}