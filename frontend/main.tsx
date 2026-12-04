import { createRoot } from "react-dom/client";
import Login01 from "./Login01";

function App() {
  return <Login01 />;
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Root element "#root" not found');
}

createRoot(rootElement).render(<App />);