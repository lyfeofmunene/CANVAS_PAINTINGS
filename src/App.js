import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom';
import Signup from './Components/Signup';
import Addcanvas from './Components/Addcanvas';
import ExploreCanvas from './Components/ExploreCanvas';
import Signin from './Components/Signin';
import MpesaPayment from './Components/MpesaPayment';
import Footer from './Components/Footer';
import Navbar from './Components/Navbar';
import Carousel from './Components/Courosel';
import ChatBot from './Components/chatbot';
import ViewCart from './Components/ViewCart';

function App() {

  return (
    <div className='image'>
      <Router>
        <div className="App">

          <div className='App-header'>
            <h1 className='text-success'>Explore Stunning Artwork</h1>
          </div>

          <Navbar/>
           <Carousel/>
         
          <Routes>
            <Route path='/signin' element={<Signin />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/addcanvas' element={<Addcanvas />} />
            <Route path='/' element={<ExploreCanvas />} />
            <Route path='/makepayment' element={<MpesaPayment />} />
            <Route path='/cart' element={<ViewCart/>}/>
          </Routes>

          <Footer/>

        </div>
      </Router>

      <section>
        <div style={{ backgroundColor: "#C3579D", textAlign: "center", padding: "10px" }}>
          <marquee behavior="" direction="right">
          <h5>Developed by <i>._I.T.S ._M.U.N.E.N.E.@.2.5.4._</i></h5>
          </marquee>
        </div>
         <ChatBot/>
      </section><br /><br />
      
    </div>
  );      
}

export default App;
