import About from "./pages/About";
import Home from "./pages/Home";
import Header from "./component/Header";
import SingleImage from "./pages/SingleImage";
import Gallery from "./pages/Gallery";
import {BrowserRouter, Routes, Route} from "react-router";

function App(){
  return(
    <BrowserRouter>
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/gallery" element={<Gallery/>}/>
        <Route path="/gallery/:imgId" element={<SingleImage/>}/>
      </Routes>
      
      <footer>
        <p>&copy; Copyright 2025</p>
      </footer>
   </BrowserRouter>
  )
}

export default App;