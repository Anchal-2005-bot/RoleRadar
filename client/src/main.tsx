import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/syne";
import "@fontsource/dm-sans";
import "@fontsource/jetbrains-mono";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
