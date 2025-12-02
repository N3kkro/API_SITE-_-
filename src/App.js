import Home from './pages/Home.jsx';
import Product from './pages/ProductPage.jsx';
import Pricing from './pages/PricingPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import {BrowserRouter as Router,Routes,Route} from "react-router";
function App() {
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/ProductPage" element={<Product />}/>
        <Route path='/PricingPage' element={<Pricing />}></Route>
        <Route path='/TeamPage' element={<TeamPage />}></Route>
      </Routes>
    </Router>
  )
}

export default App;
