import './globals.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FormPage from './pages/FormPage';
import SearchPage from './pages/SearchPage';

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<SearchPage />} />
                <Route path='/login' element={<FormPage />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
