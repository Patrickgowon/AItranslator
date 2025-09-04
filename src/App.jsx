
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Translator from './pages/Translator';


const App = () =>{

  return(
    
      <BrowserRouter>
        
        <Routes>
          <Route path={''} element={<Translator/>}/>
          
        </Routes>
      </BrowserRouter>
  )
}
export default App;

