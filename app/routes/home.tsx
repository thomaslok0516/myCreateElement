import type { Route } from "./+types/home";
import Playground from "../components/Playground";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "JSX to Virtual DOM Visualizer" },
    { name: "description", content: "Understand how JSX is transformed into JavaScript Objects (React Elements). Visualize the Virtual DOM structure and compare with React's output." },
  ];
}

export default function Home() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="text-center">JSX to Virtual DOM Visualizer</h1>
        <p className="text-center">Understand how JSX is transformed into JavaScript Objects (React Elements)</p>
      </header>
      <main className="app-main">
        <Playground />
      </main>
    </div>
  );
}
