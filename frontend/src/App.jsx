import { Route, Routes } from 'react-router-dom'
import Home from './features/home/views/homeView'
import LoginView from './features/auth/views/LoginView'
import RegisterView from './features/auth/views/RegisterView'
import ProfilePage from './features/auth/views/ProfilePage'
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginView />} />
        <Route path="/register" element={<RegisterView />} />
        <Route path='/profile' element={<ProfilePage />} />
      </Routes>
    </>
  )
}

export default App
