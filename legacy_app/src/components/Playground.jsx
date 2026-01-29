import React, { useState, useEffect } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import ReactJson from "react-json-view";
import { transpileAndRun } from "../utils/transpiler";
import { defaultLibCode } from "../utils/defaultImplementation";
import { referenceReactCode } from "../utils/referenceImplementation";
import "prismjs/themes/prism.css";

const initialJsxCode = `/** 
 * Try editing this JSX! 
 * Click "Compile & Run" to see the VDOM.
 */
<div id="container">
  <h1 style={{ color: "blue" }}>Hello World</h1>
  <p>This is a custom <b>Render</b>.</p>
</div>
`;

export default function Playground() {
    const [jsxCode, setJsxCode] = useState(initialJsxCode);
    const [libCode, setLibCode] = useState(defaultLibCode);
    const [output, setOutput] = useState(null);
    const [realOutput, setRealOutput] = useState(null);
    const [error, setError] = useState(null);

    const handleRun = () => {
        // Pass React explicitly for the transpiler to use
        const { result, realResult, error } = transpileAndRun(jsxCode, libCode, React);
        if (error) {
            setError(error);
        } else {
            setError(null);
            setOutput(result);
            setRealOutput(realResult);
        }
    };

    // Run once on mount
    useEffect(() => {
        handleRun();
    }, []);

    return (
        <div className="playground-container">
            <div className="pane editor-pane">
                <div className="pane-header">JSX Input</div>
                <div className="editor-wrapper">
                    <Editor
                        value={jsxCode}
                        onValueChange={setJsxCode}
                        highlight={(code) => highlight(code, languages.js)}
                        padding={10}
                        style={{
                            fontFamily: '"Fira code", "Fira Mono", monospace',
                            fontSize: 14,
                            backgroundColor: "#f5f5f5",
                            minHeight: "100%",
                        }}
                    />
                </div>
            </div>

            <div className="pane editor-pane" style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Top Half: Custom Implementation */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderBottom: '1px solid #ddd', minHeight: 0 }}>
                    <div className="pane-header" style={{ borderBottom: '1px solid #ddd' }}>Custom Implementation</div>
                    <div className="editor-wrapper" style={{ flex: 1, overflow: 'auto' }}>
                        <Editor
                            value={libCode}
                            onValueChange={setLibCode}
                            highlight={(code) => highlight(code, languages.js)}
                            padding={10}
                            style={{
                                fontFamily: '"Fira code", "Fira Mono", monospace',
                                fontSize: 14,
                                backgroundColor: "#f5f5f5",
                                minHeight: "100%",
                            }}
                        />
                    </div>
                </div>

                {/* Bottom Half: Reference Implementation */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#f9f9f9', minHeight: 0 }}>
                    <div className="pane-header" style={{ backgroundColor: '#eee', color: '#666', borderBottom: '1px solid #ddd' }}>
                        Reference (Read-only)
                    </div>
                    <div className="editor-wrapper" style={{ flex: 1, overflow: 'auto', opacity: 0.8 }}>
                        <Editor
                            value={referenceReactCode}
                            onValueChange={() => { }}
                            highlight={(code) => highlight(code, languages.js)}
                            padding={10}
                            style={{
                                fontFamily: '"Fira code", "Fira Mono", monospace',
                                fontSize: 14,
                                backgroundColor: "#f9f9f9",
                                minHeight: "100%",
                            }}
                            readOnly={true}
                        />
                    </div>
                </div>
            </div>

            <div className="pane preview-pane">
                <div className="pane-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Virtual DOM Comparison</span>
                    <button className="run-button" onClick={handleRun}>
                        Compile & Run
                    </button>
                </div>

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
            </div>
        </div>
    );
}
