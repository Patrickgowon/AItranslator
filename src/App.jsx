
import ChatPage from "./Pages/chatus";
import Landingpage from "./Pages/landingpage";
import LoginPage from "./Pages/login";
import SignUpPage from "./Pages/signup";
import UserDashboard from "./Pages/userdashbord";
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import WithdrawalPage from "./Pages/withdrawal";








const App = () =>{

  return(
    
      <BrowserRouter>
         
        <Routes>
          <Route path={'withdraw'} element={<WithdrawalPage/>}/>
          <Route path={'/login'} element={<LoginPage/>}/>
          <Route path={'/chatus'} element={<ChatPage/>}/>
          <Route path={'/dashboard'} element={<UserDashboard/>}/>
          <Route path={'/signup'} element={<SignUpPage/>}/>
          <Route path={'/landingpage'} element={<Landingpage/> }/>
        </Routes>
      </BrowserRouter>
  )
}
export default App;

