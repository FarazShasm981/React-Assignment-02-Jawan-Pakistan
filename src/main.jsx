import { createRoot } from "react-dom/client";
import App from "./App"


let divElement = document.getElementById('root');
createRoot(divElement).render(
  <App/>
)