import { AuthProvider } from "./context/auth-context.jsx";
import ToastProvider from "./components/common/toast.jsx";
import AppRoutes from "./routes/app-routes.jsx";

const App = () => {
  return (
    <AuthProvider>
      <ToastProvider />
      <AppRoutes />
    </AuthProvider>
  );
};

export default App;
