import { useState, useEffect, lazy, Suspense } from "react";
import CodeEditor from "@uiw/react-textarea-code-editor";
import { defaultLibCode } from "../utils/defaultImplementation";
import { referenceReactCode } from "../utils/referenceImplementation";

const CompilerOutput = lazy(() => import("./CompilerOutput"));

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
    const [runTrigger, setRunTrigger] = useState(0);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleRun = () => {
        setRunTrigger(prev => prev + 1);
    };

    return (
        <div className="playground-container">
            <div className="pane editor-pane">
                <div className="pane-header">JSX Input</div>
                <div className="editor-wrapper">
                    <CodeEditor
                        value={jsxCode}
                        language="jsx"
                        placeholder="Please enter JSX code."
                        onChange={(evn) => setJsxCode(evn.target.value)}
                        padding={15}
                        style={{
                            fontSize: 14,
                            backgroundColor: "#f5f5f5",
                            fontFamily: '"Fira code", "Fira Mono", monospace',
                            minHeight: "100%",
                            height: "100%",
                        }}
                    />
                </div>
            </div>

            <div className="pane editor-pane" style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Top Half: Custom Implementation */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderBottom: '1px solid #ddd', minHeight: 0 }}>
                    <div className="pane-header" style={{ borderBottom: '1px solid #ddd' }}>Custom Implementation</div>
                    <div className="editor-wrapper" style={{ flex: 1, overflow: 'auto' }}>
                        <CodeEditor
                            value={libCode}
                            language="js"
                            placeholder="Please enter custom implementation code."
                            onChange={(evn) => setLibCode(evn.target.value)}
                            padding={15}
                            style={{
                                fontSize: 14,
                                backgroundColor: "#f5f5f5",
                                fontFamily: '"Fira code", "Fira Mono", monospace',
                                minHeight: "100%",
                                height: "100%",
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
                        <CodeEditor
                            value={referenceReactCode}
                            language="js"
                            readOnly={true}
                            padding={15}
                            style={{
                                fontSize: 14,
                                backgroundColor: "#f9f9f9",
                                fontFamily: '"Fira code", "Fira Mono", monospace',
                                minHeight: "100%",
                                height: "100%",
                            }}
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
                    {isMounted ? (
                        <Suspense fallback={<div style={{ padding: '1rem', color: '#666' }}>Loading Compiler...</div>}>
                            <CompilerOutput
                                jsxCode={jsxCode}
                                libCode={libCode}
                                runTrigger={runTrigger}
                            />
                        </Suspense>
                    ) : (
                        <div style={{ padding: '1rem', color: '#666' }}>
                            Initializing environment...
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
