import { Toaster } from "@/components/ui/sonner"
import Router from "./router"
import AuthContextProvider from "@/lib/providers/auth-context-provider";

const App = () => {
  return (
    <AuthContextProvider>
      <div className="bg-amber-100 text-amber-950 text-center text-sm px-3 py-2" role="note">Educational demo — not affiliated with Booking.com or Airbnb. Use fictional details only. No real bookings or payments.</div>
      <Router />
      <Toaster position="top-center" richColors />
    </AuthContextProvider>
  );
}

export default App