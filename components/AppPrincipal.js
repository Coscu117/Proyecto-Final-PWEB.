const { useState, useEffect } = React;

function AppPrincipal({ currentUser, onLogout }) {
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
               <span>Bienvenido, {currentUser.displayName}</span>
                    <button onClick={onLogout} className="btn-secondary">
                        Cerrar Sesión
                    </button>
                </div>
            </nav>

            <CrearPublicacion currentUser={currentUser} />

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