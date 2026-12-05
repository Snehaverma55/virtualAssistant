import { Navigate, Route, Routes } from 'react-router-dom'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import Customize from './pages/Customize'
import Customize2 from './pages/customize2'
import Home from './pages/Home'

function App(){
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/signup" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/customize" element={<Customize />} />
            <Route path="/customize2" element={<Customize2 />} />
            <Route path="*" element={<Navigate to="/signup" replace />} />
        </Routes>
    )

}

export default App;