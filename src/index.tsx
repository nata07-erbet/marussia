import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { App } from "./components/app";
import { Provider } from "react-redux";
import { store } from "../src/store/index";
import { GlobalStyles } from './globalStyles';

const root = createRoot(document.getElementById("root") as HTMLElement);

async function enableMocking () {
  if(import.meta.env.DEV) {
    const { worker } = await import('./mocks/data/browser');

    await worker.start();
  }

};

async function starApp () {
  await enableMocking();

  root.render(
    <StrictMode>
      <Provider store={store}>
        <GlobalStyles />
        <App />
      </Provider>
    </StrictMode>,
  );
}

starApp();
