import { Route, Routes } from 'react-router-dom'
import './App.css'
import Nav from './components/common/Nav'
import Home from './pages/home/Home'
import Login from './pages/member/Login'
import Register from './pages/member/Register'
import Footer from './components/common/Footer'
import DailyLog from './pages/daily/DailyLog'
import MonthStatistics from './pages/month/MothStatistics'
import Admin from './pages/admin/Admin'
import NotFound from './pages/ui/NotFound'
import UnAuthorized from './pages/ui/UnAuthorized'
import ProtectedRoute from './guards/ProtectedRoute'
import MyPage from './pages/member/MyPage'
import ChangePw from './pages/member/ChangePw'

function App() {
  return (
    <>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>

        <Route path='/dailyLog' 
          element={
            <ProtectedRoute>
              <DailyLog/>
            </ProtectedRoute>
          }
        />

        <Route path='/monthStatistics' 
          element={
            <ProtectedRoute>
              <MonthStatistics/>
            </ProtectedRoute>
          }
        />

        <Route path='/admin' element={<Admin/>}/>
        <Route path='/myPage' element={<MyPage/>}/>
        <Route path='/changePw' element={<ChangePw/>}/>
        <Route path='*' element={<NotFound/>}/>
        <Route path='/404' element={<NotFound/>}/>
        <Route path='/401' element={<UnAuthorized/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
