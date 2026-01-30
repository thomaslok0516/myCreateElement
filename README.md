# JSX to Virtual DOM Visualizer

A high-performance interactive educational tool that visualizes how JSX is transformed into Virtual DOM objects. Built with **Remix**, **React 19**, and optimized for production with **SSR** and **Gzip compression**.

## 🚀 Features

- **Interactive Editor**: Real-time JSX editing with syntax highlighting (powered by `@uiw/react-textarea-code-editor`).
- **Deep Comparison**: Side-by-side comparison of your `customCreateElement` implementation vs. React's official `createElement`.
- **Server-Side Rendering (SSR)**: Instant initial load and SEO-friendly structure.
- **Performance Optimized**:
  - **Lazy Compilation**: Heavy Babel transformation logic is lazy-loaded to keep initial bundles small.
  - **Gzip Compression**: Assets are compressed to reduce network payload.
  - **Lighthouse Score**: Optimized Web Vitals (LCP < 0.3s).
- **React 19 & Remix**: Built on the latest modern React stack.

## � Tech Stack

- **Framework**: [Remix](https://remix.run/) (React Router v7)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **UI**: React 19, Tailwind CSS
- **Editor**: `@uiw/react-textarea-code-editor`
- **Charts**: `react-json-view` (lazy loaded)

## 📦 Getting Started

### Installation

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm run dev
```

Visit `http://localhost:5173` to start experimenting.

## 🏗 Build & Production

To build the application for production with optimizations enabled:

```bash
pnpm run build
```

This will run `react-router build` and generate Gzip-compressed assets via `vite-plugin-compression`.

### Performance Metrics

After recent optimizations (SSR + Lazy Loading + Gzip):
- **LCP**: Reduced from 2.1s to **0.3s**.
- **Bundle Size**: Editor bundle compressed by **65%**, Compiler bundle by **77%**.

## 📂 Project Structure

- `app/routes/home.tsx`: Main page layout and server-side data loading.
- `app/components/Playground.tsx`: The interactive editor playground.
- `app/components/CompilerOutput.tsx`: Lazy-loaded component handling Babel compilation and JSON visualization.
- `app/utils/`: Contains the reference and default custom implementations.

## 📝 License

MIT
