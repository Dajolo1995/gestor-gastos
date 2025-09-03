import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ConfigProvider } from "antd";
import { BrowserRouter as Router } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "./config/apolloClient.ts";
import "./lib/chart";

createRoot(document.getElementById("root")!).render(
  <ConfigProvider>
    <Router>
      <ApolloProvider client={apolloClient}>
        {" "}
        <App />
      </ApolloProvider>
    </Router>
  </ConfigProvider>
);
