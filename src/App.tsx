import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ClickSpark from './components/ClickSpark';
import Loading from './components/loading/Loading';
import Navbar from './components/navbar/Navbar';
import { applySeoFromManifest } from './manifest/seo';
import './App.css';

const Home = React.lazy(() => import('./pages/home/Home'));
const VenturesLayout = React.lazy(() => import('./pages/VenturesLayout'));
const BlogsLayout = React.lazy(() => import('./pages/blogs/BlogLayout'));
const BlogPost = React.lazy(() => import('./pages/blogs/BlogPost'));
const PageNotFound = React.lazy(() => import('./pages/notFound/PageNotFound'));

function App() {
  useEffect(() => {
    applySeoFromManifest();
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <ClickSpark
        sparkColor="#ffffffff"
        sparkSize={12}
        sparkRadius={20}
        sparkCount={12}
        duration={500}
        easing="ease-out"
        extraScale={1.2}
      >
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/ventures" element={<VenturesLayout />} />
            <Route path="/blogs" element={<BlogsLayout />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
      </ClickSpark>
    </BrowserRouter>
  );
}

export default App;
