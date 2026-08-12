import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ReservationProvider } from "./contexts/ReservationContext";
import { Navbar } from "./components/Navbar";
import BrowseRooms from "./pages/BrowseRooms";
import RoomDetail from "./pages/RoomDetail";
import MyReservations from "./pages/MyReservations";

function Router() {
  return (
    <Switch>
      <Route path="/" component={BrowseRooms} />
      <Route path="/room/:id" component={RoomDetail} />
      <Route path="/reservations" component={MyReservations} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <ReservationProvider>
          <TooltipProvider>
            <Toaster position="bottom-right" richColors />
            <div className="min-h-screen flex flex-col bg-background text-foreground">
              <Navbar />
              <main className="flex-1">
                <Router />
              </main>
            </div>
          </TooltipProvider>
        </ReservationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
