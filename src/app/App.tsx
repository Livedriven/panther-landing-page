import { Route, Routes } from 'react-router';
import './style/app.css';
import Introduction from './pages/introduction/Introduction'
import Melanism from './pages/melanism/Melanism'
import Anatomy from './pages/anatomy/Anatomy';
import Evolution from './pages/evolution/Evolution';
import Hunt from './pages/hunt/Hunt';
import Conservation from './pages/conservation/Conservation';
import Curiosities from './pages/curiosities/Curiosities';
import LayoutPage from './components/Layout/Layout';

function App() {

  return (
    <Routes>
      <Route element={<LayoutPage/>}>
        <Route index element={<Introduction />} />
        <Route path='/melanismo' element={<Melanism />} />
        <Route path='/anatomia' element={<Anatomy />} />
        <Route path='/evolucao' element={<Evolution />} />
        <Route path='/caça' element={<Hunt />} />
        <Route path='/conservacao' element={<Conservation />} />
        <Route path='/curiosidades' element={<Curiosities />} />
      </Route>
    </Routes>
  )
}

export default App
