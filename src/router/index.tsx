import React from "react";
import { Route, Routes } from "react-router-dom";
import Routers from "@/config/Router";

const Router: React.FC = () => {
  return (
    <Routes>
      {Routers().map((router, index) => (
        <Route
          key={`${router.path}-${index}`}
          path={router.path}
          element={<router.component />}
        />
      ))}
    </Routes>
  );
};
    
export default Router;
