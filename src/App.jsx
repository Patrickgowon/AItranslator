
import ChatPage from "./Pages/chatus";
import Landingpage from "./Pages/landingpage";
import LoginPage from "./Pages/login";
import SignUpPage from "./Pages/signup";
import UserDashboard from "./Pages/userdashbord";
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import WithdrawalPage from "./Pages/withdrawal";
import ChangePasswordPage from "./Pages/changepassword";
import TwoFactorAuth from "./Pages/twofactorau";
import WalletPage from "./Pages/wallet";
import CalendarPage from "./Pages/calender";
import ReferralPage from "./Pages/refferal";
import ReminderPage from "./Pages/reminder";
import SecurityPage from "./Pages/security";
import SettingsPage from "./Pages/setting";
import AdminDashboard from "./admindashboard/admindashboard";
import UsersPage from "./admindashboard/users";









const App = () =>{

  return(
    
      <BrowserRouter>
        
        <Routes>
          <Route path={'users'} element={<UsersPage/>}/>
          <Route path={'/admindashboard'} element={<AdminDashboard/>}/>
          <Route path={'/setting'} element={<SettingsPage/>}/>
          <Route path={'/security'} element={<SecurityPage/>}/>
          <Route path={'/reminder'} element={<ReminderPage/>}/>
          <Route path={'/refer'} element={<ReferralPage/>}/>
          <Route path={'/calen'} element={<CalendarPage/>}/>
          <Route path={'/wallet'} element={<WalletPage/>}/>
          <Route path={'/twofactor'} element={<TwoFactorAuth/>}/>
          <Route path={'/changpassword'} element={<ChangePasswordPage/>}/>
          <Route path={'/withdraw'} element={<WithdrawalPage/>}/>
          <Route path={'/login'} element={<LoginPage/>}/>
          <Route path={'/chatus'} element={<ChatPage/>}/>
          <Route path={'/dashboard'} element={<UserDashboard/>}/>
          <Route path={'/signup'} element={<SignUpPage/>}/>
          <Route path={'/'} element={<Landingpage/> }/>
        </Routes>
      </BrowserRouter>
  )
}
export default App;

