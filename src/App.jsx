import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Toaster } from "@/components/ui/toaster";
import { GlitchCursor } from "./components/GlitchCursor";
import ScrollProgress from "./components/ScrollProgress";  // import the component
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
  return (
    <>
      <ScrollProgress />  {/* Add this line here */}
      <GlitchCursor />
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <SpeedInsights />
    </>
  );
}

export default App;
