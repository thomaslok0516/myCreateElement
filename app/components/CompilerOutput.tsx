import React, { useState, useEffect } from "react";
// @ts-ignore - Vite CJS compatibility
import ReactJsonImport from "react-json-view";
// @ts-ignore - Vite CJS compatibility
const ReactJson = ReactJsonImport.default || ReactJsonImport;
import { transpileAndRun } from "../utils/transpiler";

interface CompilerOutputProps {
    jsxCode: string;
    libCode: string;
    runTrigger: number; // Increment to run
}

export default function CompilerOutput({ jsxCode, libCode, runTrigger }: CompilerOutputProps) {
    const [output, setOutput] = useState<any>(null);
    const [realOutput, setRealOutput] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Debounce or just run? The user clicks "Run" so we can just run.
        // But wait, the previous code ran on mount.
        // We can just run whenever dependencies change or we can accept a trigger.
        // Let's use an effect on the code inputs, but maybe we want to control it via the button in the parent?
        // Actually, the parent `Playground` has the "Run" button.
        // So the parent should probably pass a "run" signal or we just run whenever code changes if that's the desired behavior (though the original had a button).

        // Wait, the original code had a "Compile & Run" button, but ALSO ran on mount.
        // Let's keep the "run on command" behavior mainly, but run once on mount.

        handleRun();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [runTrigger]); // Run when trigger changes

    const handleRun = () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { result, realResult, error } = transpileAndRun(jsxCode, libCode, React);
        if (error) {
            setError(error);
        } else {
            setError(null);
            setOutput(result);
            setRealOutput(realResult);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            {error ? (
                <div className="error-banner">
                    <strong>Error:</strong>
                    <pre>{error}</pre>
                </div>
            ) : (
                <>
                    <div className="json-wrapper" style={{ flex: 1, borderBottom: '1px solid #ddd' }}>
                        <div style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 10, paddingBottom: '4px', borderBottom: '1px solid #eee', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 'bold', color: '#666' }}>
                            Your Output (Simplified)
                        </div>
                        <ReactJson
                            src={output || {}}
                            name={false}
                            displayDataTypes={false}
                            quotesOnKeys={false}
                            theme="rjv-default"
                            style={{ fontSize: "14px", backgroundColor: "transparent" }}
                        />
                    </div>
                    <div className="json-wrapper" style={{ flex: 1, backgroundColor: '#f9f9f9' }}>
                        <div style={{ position: 'sticky', top: 0, background: '#f9f9f9', zIndex: 10, paddingBottom: '4px', borderBottom: '1px solid #eee', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 'bold', color: '#666' }}>
                            Real React Output
                        </div>
                        <ReactJson
                            src={realOutput || {}}
                            name={false}
                            displayDataTypes={false}
                            quotesOnKeys={false}
                            theme="rjv-default"
                            style={{ fontSize: "14px", backgroundColor: "transparent" }}
                            collapsed={2}
                        />
                    </div>
                </>
            )}
        </div>
    );
}
