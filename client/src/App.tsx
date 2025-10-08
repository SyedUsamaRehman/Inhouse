import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import VideoEditing from "@/pages/services/VideoEditing";
import DigitalMarketing from "@/pages/services/DigitalMarketing";
import Signboard from "@/pages/services/Signboard";
import Printing from "@/pages/services/Printing";
import Interior from "@/pages/services/Interior";
import Construction from "@/pages/services/Construction";
import Cladding from "@/pages/services/Cladding";
import Products from "@/pages/Products";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services/video-editing" component={VideoEditing} />
          <Route path="/services/digital-marketing" component={DigitalMarketing} />
          <Route path="/services/signboard" component={Signboard} />
          <Route path="/services/printing" component={Printing} />
          <Route path="/services/interior" component={Interior} />
          <Route path="/services/construction" component={Construction} />
          <Route path="/services/cladding" component={Cladding} />
          <Route path="/products" component={Products} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
