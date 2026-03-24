import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom';
import Signup from './Components/Signup';
import Addcanvas from './Components/Addcanvas';
import GetCanvas from './Components/GetCanvas';
import Signin from './Components/Signin';
import MpesaPayment from './Components/MpesaPayment';
function App(){
  return(
    <div className='image'>
    <Router>
    <div className="App">
     <div className='App-header'>
      <h1 className='text-danger'>Welcome to canvas painting</h1>
      </div>
     

      {/* link to connect the routes*/}
      <nav>
        <Link to='/signup' className='btn btn-outline-success ms-2'>Signup</Link>
        <Link to='/signin' className='btn btn-outline-warning ms-2'>Sigin</Link>
        <Link to='/' className='btn btn-outline-warning ms-2'>Getcanvas</Link>
        
        <Link to='/addproduct' className='btn btn-outline-warning ms-2'>Add Addcanvaspainting</Link>
      </nav>
{/* routing the components */}
<Routes>
  <Route path='/signin' element={<Signin/>}/>
  <Route path='/signup' element={<Signup/>}/>
  <Route path='/addproduct' element={<Addcanvas/>}/>
   <Route path='/' element={<GetCanvas/>}/>
    <Route path='/makepayment' element={<MpesaPayment/>}/>

</Routes>



    </div>
    </Router>
    <footer>
      <h2 marquee='right'>Welcome to JIJO@254</h2>
    </footer>
      </div>
  
  );
  }
export default App;
