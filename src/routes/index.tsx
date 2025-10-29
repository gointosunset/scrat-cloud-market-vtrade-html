import HomeIndex from "@/pages";
import { Routes, Route, HashRouter } from "react-router-dom";

const IRoutes = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomeIndex />}></Route>
      </Routes>
    </HashRouter>
  );
};

export default IRoutes;
