import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button, Input, Card } from '../../../shared/components';
import { IS_MOCK_MODE } from '../../../shared/utils/api';
import './Login.css';

/**
 * Login Page
 * Modern split-screen design with image slideshow
 */
export function Login() {
    const navigate = useNavigate();
    const { login, isLoading } = useAuth();

    // Image slideshow URLs (local images from public folder)
    // Note: Folder name is case-insensitive on Windows, but use lowercase to match filesystem
    const slideshowImages = [
        '/ic27/hero.jpg',
        '/slideshowimages/_NU27875.jpg',
        '/slideshowimages/CCPCJ\'26.jpg',
        '/slideshowimages/Council2.png',
        '/slideshowimages/Group.jpg',
        '/slideshowimages/henry.jpg',
        '/slideshowimages/plac.jpg',
        '/slideshowimages/plac2.jpg',
        '/slideshowimages/Press\'26.jpg',
        '/slideshowimages/salama.jpg'
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Allow minimal scrolling
    useEffect(() => {
        document.body.style.overflow = 'auto';
        document.body.style.height = '100vh';
        
        return () => {
            document.body.style.overflow = '';
            document.body.style.height = '';
        };
    }, []);

    // Image slideshow rotation
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % slideshowImages.length);
        }, 2500); // Change image every 2.5 seconds

        return () => clearInterval(interval);
    }, [slideshowImages.length]);

    const [formData, setFormData] = useState({
        email: IS_MOCK_MODE ? 'delegate@nimun.local' : '',
        password: IS_MOCK_MODE ? 'demo123' : ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(''); // Clear error on input
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email || !formData.password) {
            setError('Please fill in all fields');
            return;
        }

        const result = await login(formData.email, formData.password);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
        }
    };

    return (
        <div className="login-page">
            {/* Left Panel - Branding & Slideshow */}
            <div className="login-left-panel">
                <div className="login-slideshow">
                    {slideshowImages.map((image, index) => (
                        <div
                            key={index}
                            className={`login-slideshow-image ${index === currentImageIndex ? 'active' : ''}`}
                            style={{ backgroundImage: `url(${image})` }}
                        />
                    ))}
                </div>
                <div className="login-left-overlay"></div>
                <div className="login-brand-content">
                    <p className="login-kicker"><span>NIMUN INTERNATIONAL CONFERENCE</span><i /></p>
                    <div className="login-logo">
                        <span className="login-logo-text">NIMUN</span>
                        <span className="login-logo-year">'27</span>
                    </div>
                    <p className="login-tagline">SETTING THE STANDARD</p>
                    <p className="login-portal-label">DELEGATE PORTAL</p>
                </div>
                <img src="/ic27/stamp.png" alt="NIMUN'27 Setting the Standard emblem" className="login-stamp" />
                <span className="login-corner login-corner--tl" aria-hidden="true" />
                <span className="login-corner login-corner--br" aria-hidden="true" />
            </div>

            {/* Right Panel - Form */}
            <div className="login-right-panel">
                <div className="login-form-container">
                    <div className="login-mobile-brand">NIMUN<span>'27</span></div>
                    <Card variant="elevated" padding="large" className="login-card">
                        <h1 className="login-title">WELCOME <b>BACK</b></h1>
                        <p className="login-subtitle">Sign in to access your delegate dashboard</p>

                        {IS_MOCK_MODE && (
                            <div className="login-mock-hint">
                                Local demo mode · credentials are pre-filled
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="login-form">
                            <Input
                                label="Email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your.email@example.com"
                                required
                                autoComplete="email"
                            />

                            <Input
                                label="Password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                                autoComplete="current-password"
                            />

                            {error && (
                                <div className="login-error">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                        <path d="M8 1a7 7 0 100 14A7 7 0 008 1zM7 4.5a1 1 0 112 0v3a1 1 0 11-2 0v-3zm1 7.5a1, 1 0 100-2 1 1 0 000 2z" />
                                    </svg>
                                    {error}
                                </div>
                            )}

                            <Button
                                type="submit"
                                variant="primary"
                                size="large"
                                fullWidth
                                loading={isLoading}
                            >
                                Sign In
                            </Button>
                        </form>

                        <div className="login-divider">
                            <span>or</span>
                        </div>

                        <div className="login-claim-prompt">
                            <p>First time here?</p>
                            <Link to="/claim" className="login-claim-link">
                                Claim your account with your token
                            </Link>
                        </div>

                        <div className="login-forgot-password">
                            <Link to="/forgot-password" className="login-forgot-link">
                                Forgot your password?
                            </Link>
                        </div>
                    </Card>
                    <span className="login-card-corner login-card-corner--tl" aria-hidden="true" />
                    <span className="login-card-corner login-card-corner--br" aria-hidden="true" />
                    <img src="/ic27/star.png" className="login-star" alt="" aria-hidden="true" />
                </div>
            </div>
        </div>
    );
}

export default Login;
