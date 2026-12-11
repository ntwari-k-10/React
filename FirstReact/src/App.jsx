
import './App.css'
import Footer from '../components/footer.jsx'
import Info from '../components/info.jsx'
import About from '../components/About.jsx'
import Interests from '../components/interests.jsx'


export default  function App(){
  return(
      <div className='body'>
  <Info/>
  <About/>
  <Interests/>
  <Footer/>
  </div>
  )
}
