import { Routes, Route, Navigate } from "react-router-dom";
import { Signup } from "./pages/Signup";
import { Login } from "./pages/Login";
import { AuthLayout } from "./components/layouts/AuthLayout";
import { Overview } from "./pages/Overview";
import { VerifyAccount } from "./pages/VerifyAccount";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ResetPassword } from "./pages/ResetPassword";
import { PageNotFound } from "./pages/PageNotFound";
import { ProtectedRoutes } from "./components/ProtectedRoutes";
import { AppLayout } from "./components/layouts/AppLayout";
import { Transactions } from "./pages/Transactions";
import { Account } from "./pages/Account";
import { Pots } from "./pages/Pots";
import { Budgets } from "./pages/Budgets";
import { RecurringBills } from "./pages/RecurringBills";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace></Navigate>}
        ></Route>

        <Route
          path="/verify-account/:token"
          element={<VerifyAccount />}
        ></Route>

        <Route element={<AuthLayout />}>
          <Route path="/signup" element={<Signup />}></Route>
          <Route
            path="/account"
            element={<ProtectedRoutes children={<Account />} />}
          ></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/forgot-password" element={<ForgotPassword />}></Route>
          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          ></Route>
        </Route>
        <Route element={<AppLayout />}>
          <Route
            path="/overview"
            element={<ProtectedRoutes children={<Overview />} />}
          ></Route>
          <Route
            path="/transactions"
            element={<ProtectedRoutes children={<Transactions />} />}
          ></Route>
          <Route
            path="/pots"
            element={<ProtectedRoutes children={<Pots />} />}
          ></Route>
          <Route
            path="/budgets"
            element={<ProtectedRoutes children={<Budgets />} />}
          ></Route>

          <Route
            path="/recurring-bills"
            element={<ProtectedRoutes children={<RecurringBills />} />}
          ></Route>
        </Route>

        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
    </>
  );
}

export default App;
