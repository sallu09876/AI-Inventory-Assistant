import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import Layout from './layouts/Layout';
import { SearchProvider } from './context/SearchContext';
import { ThemeProvider } from './context/ThemeContext';

// Component to handle scrolling to top on route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ThemeProvider>
        <SearchProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
            </Routes>
          </Layout>
        </SearchProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
