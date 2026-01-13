
import './App.css'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/footerComponent'
import ListEmployeeComponet from './components/ListEmployeeComponet'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'


function App() {

  return (
    <>
    <BrowserRouter>
     <HeaderComponent/>
      <Routes>
        <Route path='/' element={<ListEmployeeComponet/>}></Route>
        <Route path='/employees' element={<ListEmployeeComponet/>}></Route>
        <Route path='/add-employee' element={<EmployeeComponent/>}></Route>
        
      </Routes>
      <FooterComponent/>
      </BrowserRouter>
     
      
    </>
  )
}

export default App
