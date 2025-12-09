const { useState, useEffect } = React;

function TarjetaPublicacion({ post }) {
    const formatDate = (timestamp) => {
        if (!timestamp) return 'Hace un momento';
        
        const date = timestamp.toDate();
        const now = new Date();
        const diff = now - date;
        
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        
        if (minutes < 1) return 'Hace un momento';
        if (minutes < 60) return `Hace ${minutes} minuto${minutes > 1 ? 's' : ''}`;
        if (hours < 24) return `Hace ${hours} hora${hours > 1 ? 's' : ''}`;
        return `Hace ${days} día${days > 1 ? 's' : ''}`;
    };

    return (
        <div className="post-card">
            <div className="post-header">
                <h3>{post.authorName || 'Usuario'}</h3>
                <span className="post-time">{formatDate(post.timestamp)}</span>
            </div>
            <div className="post-content">
                <p>{post.content}</p>
            </div>
        </div>
    );
}