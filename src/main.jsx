import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css';
import Contact from './pages/contact.jsx';
import { ClerkProvider } from '@clerk/clerk-react'
import Profile from './pages/profile/index.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AddListing from './pages/add-listing/index.jsx';
import { Toaster } from './components/ui/sonner.jsx';
import SearchByCategory from './pages/search/[category]/index.jsx';
import SearchBar from './pages/search/index.jsx';
import CarDetail from './pages/car-details/[id]/index.jsx';





// Import your publishable key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key")
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path='/' element={<App />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/add-listing' element={<AddListing />} />
          <Route path='/search/:category' element={<SearchByCategory />} />
          <Route path='/search' element={<SearchBar />} />
          <Route path='/car-details/:id' element={<CarDetail />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      <Toaster/>


    </ClerkProvider>
  </StrictMode >,
)
