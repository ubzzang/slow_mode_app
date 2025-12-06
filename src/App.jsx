import { Route, Routes } from 'react-router-dom'
import './App.css'
import Nav from './components/common/Nav'
import Home from './pages/home/Home'
import Login from './pages/member/Login'
import Register from './pages/member/Register'
import Footer from './components/common/Footer'
import DailyLog from './pages/daily/DailyLog'
import MonthStatistics from './pages/month/MothStatistics'

function App() {
  return (
    <>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dailyLog' element={<DailyLog/>}/>
        <Route path='/monthStatistics' element={<MonthStatistics/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
