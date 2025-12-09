const { useState, useEffect } = React;

function PaginaAutenticacion({ onBack }) {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        nombre: '',
        apellido: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const { username, password, nombre, apellido } = formData;

        if (!username || !password || !nombre || !apellido) {
            alert('Todos los campos son obligatorios');
            return;
        }

        try {
            const userCredential = await auth.createUserWithEmailAndPassword(
                `${username}@muro.com`,
                password
            );

            await userCredential.user.updateProfile({
                displayName: `${nombre} ${apellido}`
            });

            await db.collection('users').doc(userCredential.user.uid).set({
                username: username,
                nombre: nombre,
                apellido: apellido,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            alert('Usuario registrado exitosamente');
            setFormData({ username: '', password: '', nombre: '', apellido: '' });
        } catch (error) {
            console.error('Error al registrar:', error);
            alert('Error al registrar: ' + error.message);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        const { username, password } = formData;

        if (!username || !password) {
            alert('Usuario y contraseña son obligatorios');
            return;
        }

        try {
            await auth.signInWithEmailAndPassword(
                `${username}@muro.com`,
                password
            );
        } catch (error) {
            console.error('Error al iniciar sesión:', error);
            alert('Usuario o contraseña incorrectos');
        }
    };

    return (
        <div className="container">
            <div className="auth-container">
                <h1>Muro Interactivo</h1>
                
                {onBack && (
                    <button onClick={onBack} className="back-button">
                        ← Volver a ver publicaciones
                    </button>
                )}
                
                {isLogin ? (
                    <div className="form-container">
                        <h2>Iniciar Sesión</h2>
                        <form onSubmit={handleLogin}>
                            <input
                                type="text"
                                name="username"
                                placeholder="Usuario"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Contraseña"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <button type="submit" className="btn-primary">
                                Iniciar Sesión
                            </button>
                        </form>
                        <p>
                            ¿No tienes cuenta?{' '}
                            <a onClick={() => setIsLogin(false)}>Regístrate</a>
                        </p>
                    </div>
                ) : (
                    <div className="form-container">
                        <h2>Crear Cuenta</h2>
                        <form onSubmit={handleRegister}>
                            <input
                                type="text"
                                name="username"
                                placeholder="Usuario"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Contraseña"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="text"
                                name="nombre"
                                placeholder="Nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="text"
                                name="apellido"
                                placeholder="Apellido"
                                value={formData.apellido}
                                onChange={handleChange}
                                required
                            />
                            <button type="submit" className="btn-primary">
                                Registrarse
                            </button>
                        </form>
                        <p>
                            ¿Ya tienes cuenta?{' '}
                            <a onClick={() => setIsLogin(true)}>Inicia sesión</a>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}