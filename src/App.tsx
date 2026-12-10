import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import ProtectedRoute from "./components/ProtectedRoute";
import Analyze from "./pages/Analyze";
import History from "./pages/History";
import AnalysisDetails from "./pages/AnalysisDetails";
import NotFound from "./pages/NotFound";
import AuthSetup from "./components/AuthSetup";
import MainLayout from "./layouts/MainLayout";


function App() {

  return (
    <>
      <AuthSetup />
      <Toaster position="top-right" />

      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Landing />} />
          <Route element={<ProtectedRoute />}>
            <Route path="analyze" element={<Analyze />} />
            <Route path="history" element={<History />} />
            <Route path="history/:id" element={<AnalysisDetails />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
