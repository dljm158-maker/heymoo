import { useState } from "react";
import { createRoot } from "react-dom/client";
import Chat from "./Chat";
import Login01 from "./Login01";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return isAuthenticated ? (
    <Chat />
  ) : (
    <Login01 onLoginSuccess={() => setIsAuthenticated(true)} />
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Root element "#root" not found');
}

createRoot(rootElement).render(<App />);