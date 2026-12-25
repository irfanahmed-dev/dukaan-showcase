import { HashRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import HubPage from "@/pages/HubPage";
import DemoPage from "@/pages/DemoPage";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HubPage />} />
        <Route path="/demo/:slug" element={<DemoPage />} />
        <Route path="*" element={<HubPage />} />
      </Routes>
      <Toaster position="bottom-center" richColors />
    </HashRouter>
  );
}
