import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import FixedDepositScreen from "./deposits/pages/FixedDepositScreen";
import FDOptionsScreen from "./deposits/pages/FDOptionsListScreen";
import FDPlanDetailsScreen from "./deposits/pages/FDPlanDetailsScreen";
import FDInvestmentScreen from "./deposits/pages/FDInvestmentScreen";
import FDReviewScreen from "./deposits/pages/FDReviewScreen";
import PanReviewScreen from "./deposits/pages/PanReviewScreen";
import { APP_ROUTES_PATH } from "./AppConstant";
import PaymentScreen from "./deposits/pages/PaymentScreen";
import PaymentSuccessScreen from "./deposits/pages/PaymentSuccessScreen";
import PanInputScreen from "./deposits/pages/PanInputScreen";
export default function App() {
  return (
    <BrowserRouter> {/* Critical: This must wrap everything */}
      <Routes>
        <Route path={APP_ROUTES_PATH.HOME} element={<FixedDepositScreen />} />
        <Route path={APP_ROUTES_PATH.BANKS} element={<FDOptionsScreen />} />
        <Route path={APP_ROUTES_PATH.FD_PLANS} element={<FDPlanDetailsScreen />} />
        <Route path={APP_ROUTES_PATH.FD_INVESTMENT} element={<FDInvestmentScreen />} />
        <Route path={APP_ROUTES_PATH.FD_REVIEW} element={<FDReviewScreen />} />
        <Route path={APP_ROUTES_PATH.PAN_INPUT} element={<PanInputScreen />} />
        <Route path={APP_ROUTES_PATH.PAN_REVIEW} element={<PanReviewScreen />} />
        <Route path={APP_ROUTES_PATH.PAYMENT} element={<PaymentScreen />} />
        <Route path={APP_ROUTES_PATH.PAYMENT_SUCCESS} element={<PaymentSuccessScreen />} />
      </Routes>
    </BrowserRouter>
  );
}