import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Repositories from './pages/Respositories'
import RepoDetails from './pages/RepoDetails'
import Navbar from './components/NavBar'
import './App.css'
function App() {

    return (
        <div className="container">
            <Navbar />
            <Routes>
                <Route path='/' element={ <Home/> } />
                <Route path='/repos' element={ <Repositories/> } />
                <Route path='/repos/:username/:repoName' element={ <RepoDetails/> } />
            </Routes>
        </div>
    )
}

export default App
