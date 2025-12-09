const { useState, useEffect } = React;

function CrearPublicacion({ currentUser }) {
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!content.trim()) {
            alert('Escribe algo antes de publicar');
            return;
        }

        setIsSubmitting(true);

        try {
            await db.collection('posts').add({
                content: content,
                authorId: currentUser.uid,
                authorName: currentUser.displayName,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });

            setContent('');
            alert('Publicación creada exitosamente');
        } catch (error) {
            console.error('Error al crear publicación:', error);
            alert('Error al crear la publicación');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="create-post">
            <h2>Crear Publicación</h2>
            <form onSubmit={handleSubmit}>
                <textarea
                    placeholder="¿Qué estás pensando?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="3"
                    disabled={isSubmitting}
                />
                <button 
                    type="submit" 
                    className="btn-primary"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Publicando...' : 'Publicar'}
                </button>
            </form>
        </div>
    );
}