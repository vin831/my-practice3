import './App.css'
import { BrowserRouter,Link, Routes, Route} from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'

function App() {
  const App = () => () => {
  }
  return (
    <BrowserRouter>
    <div>
      
        <h2>React Router Demo</h2>
            <h2><button><Link to="/">Home</Link></button></h2>
          <p></p>
            <h2><button><Link to="/about">About</Link></button></h2>
          <p></p>
            <h2><button><Link to="/contact">Contact</Link></button></h2>
          <p></p>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        
 
      </main>
    </div>
    </BrowserRouter>
  )
}

export default App;
