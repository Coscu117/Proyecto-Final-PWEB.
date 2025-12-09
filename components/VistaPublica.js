const { useState, useEffect } = React;

function VistaPublica({ onShowLogin }) {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const unsubscribe = db.collection('posts')
            .orderBy('timestamp', 'desc')
            .onSnapshot(snapshot => {
                const postsData = [];
                snapshot.forEach(doc => {
                    postsData.push({
                        id: doc.id,
                        ...doc.data()
                    });
                });
                setPosts(postsData);
            });

        return () => unsubscribe();
    }, []);

    return (
        <div className="container">
            <nav className="navbar">
                <h1>Muro Interactivo</h1>
                <div className="user-info">
                    <span>Modo público</span>
                    <button onClick={onShowLogin} className="btn-secondary">
                        Iniciar Sesión
                    </button>
                </div>
            </nav>

            <div className="create-post" style={{background: 'rgba(236, 72, 153, 0.1)', borderLeft: '4px solid var(--accent)'}}>
                <h2>¿Quieres publicar?</h2>
                <p>
                    Inicia sesión para crear tus propias publicaciones
                </p>
                <button onClick={onShowLogin} className="btn-primary" style={{width: 'auto', padding: '12px 28px'}}>
                    Iniciar Sesión / Registrarse
                </button>
            </div>

            <div className="posts-container">
                <h2>Publicaciones</h2>
                <div className="posts-list">
                    {posts.length === 0 ? (
                        <p className="no-posts">
                            No hay publicaciones aún. ¡Sé el primero en publicar!
                        </p>
                    ) : (
                        posts.map(post => <TarjetaPublicacion key={post.id} post={post} />)
                    )}
                </div>
            </div>
        </div>
    );
}