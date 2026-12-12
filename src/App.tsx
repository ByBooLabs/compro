import { BrowserRouter, Route, Routes } from 'react-router';
import { AboutPage } from '@/pages/AboutPage';
import { HomePage } from '@/pages/HomePage';
import { RouteScroll } from '@/components/layout/RouteScroll';

function App() {
  const basePath = import.meta.env.BASE_URL;

  return (
    <BrowserRouter basename={basePath.startsWith('/') ? basePath : undefined}>
      <RouteScroll />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
