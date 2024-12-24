import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductListPage from './pages/ProductListPage';
import MyPublicationsPage from './pages/MyPublicationsPage';
import CreatePublicationPage from './pages/CreatePublicationPage';
import ProductPage from './pages/ProductPage';
import { AuthProvider } from './contexts/AuthContext';
import PublicationDetailsPage from './pages/PublicationDetailsPage';
import EditPublicationPage from './pages/EditPublicationPage';
import './styles/App.css';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="App">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<RegisterPage />} />
                        <Route path="/products" element={<ProductListPage />} />
                        <Route path="/products/:productId" element={<ProductPage />} />
                        <Route path="/my-publications" element={<MyPublicationsPage />} />
                        <Route path="/create-publication" element={<CreatePublicationPage />} />
                        <Route path="/publication/:id" element={<PublicationDetailsPage />} />
                        <Route path="/edit-publication/:id" element={<EditPublicationPage />} />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
