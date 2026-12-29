import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Blog from './pages/Blog';
import ArticlePage from './pages/ArticlePage';
import AddArticle from './pages/AddArticle';

function App() {
  return (
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <main className="container main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/article/:id" element={<ArticlePage />} />
              <Route path="/dodaj" element={<AddArticle />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
  );
}

export default App;