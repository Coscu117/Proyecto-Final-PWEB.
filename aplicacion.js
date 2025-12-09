const { useState, useEffect } = React;

function App() {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAuthPage, setShowAuthPage] = useState(false);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            setCurrentUser(user);
            setLoading(false);
            if (user) {
                setShowAuthPage(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        try {
            await auth.signOut();
            setShowAuthPage(false);
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    };

    if (loading) {
        return <div className="loading">Cargando...</div>;
    }

    if (currentUser) {
        return <AppPrincipal currentUser={currentUser} onLogout={handleLogout} />;
    }

    return showAuthPage ? (
        <PaginaAutenticacion onBack={() => setShowAuthPage(false)} />
    ) : (
        <VistaPublica onShowLogin={() => setShowAuthPage(true)} />
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);