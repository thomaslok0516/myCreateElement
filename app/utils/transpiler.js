import * as Babel from "@babel/standalone";

/**
 * Transpiles JSX code to JavaScript that calls MyReact.createElement.
 * Then evaluates it to return the resulting object tree.
 */
export function transpileAndRun(jsxCode, libCode, React) {
    try {
        // 1. Evaluate the Library Code (MyReact)
        const executableLibCode = libCode.replace(/export\s+/g, "");
        const createLib = new Function(`
            const exports = {};
            ${executableLibCode}
            if (typeof createElement !== 'undefined') {
                exports.createElement = createElement;
            }
            return exports;
        `);

        const myReactLib = createLib();
        if (!myReactLib.createElement) {
            throw new Error("Generic Error: Your implementation must define and export (or generic declare) 'createElement'.");
        }

        const MyReact = { createElement: myReactLib.createElement };

        // 2. Custom React Transpilation & Evaluation
        const customTranspiled = Babel.transform(jsxCode, {
            presets: [],
            plugins: [
                ["transform-react-jsx", { pragma: "MyReact.createElement", pragmaFrag: "MyReact.Fragment" }],
            ],
        }).code;

        const customFunc = new Function("MyReact", "code", `return eval(code);`);
        const customResult = customFunc(MyReact, customTranspiled);

        // 3. Real React Transpilation & Evaluation
        // We use standard React.createElement
        const realTranspiled = Babel.transform(jsxCode, {
            presets: [],
            plugins: [
                ["transform-react-jsx", { pragma: "React.createElement", pragmaFrag: "React.Fragment" }],
            ],
        }).code;

        const realFunc = new Function("React", "code", `return eval(code);`);
        const realResult = realFunc(React, realTranspiled);

        return {
            result: customResult,
            realResult,
            error: null,
            transpiled: customTranspiled
        };
    } catch (err) {
        return {
            result: null,
            realResult: null,
            error: err.message,
            transpiled: ""
        };
    }
}
