
 import Header from './Header';
import  Footer from './Footer';

 import './index.css';


 function App() {
  return(
  <>
  <Header />
     <h1 style={{color:'darkblue',textAlign:'center'}}>Hello,React</h1>
     <div className="container"> this is div container </div>
     <h2>This is h2 heading</h2>
  <Footer />
  </>
  );
 }
export default App;
