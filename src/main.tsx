import { createRoot } from "react-dom/client";
import App, { router } from "./app/App.tsx";
import "./styles/index.css";

const root = document.getElementById("root")!;
const show = () => createRoot(root).render(<App />);

// The page's text is already in the HTML file (see scripts/prerender.mjs). Keep it on screen
// until the interactive version is ready, then swap it in one step, without a "Loading" flash.
if (!root.firstElementChild || router.state.initialized) show();
else {
  const stop = router.subscribe((state) => {
    if (state.initialized) { stop(); show(); }
  });
}
