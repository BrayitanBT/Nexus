import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { hacerLogout, obtenerInfoUsuario } from '../servicios/auth';
//css
import '../assests/css/Header.css'

//imagenes
import Carrito from '../assests/img/carrito.png';
import User from '../assests/img/user.png';
import Logo from '../assests/img/logo.png';

const Header = () => {
    const { getTotalItems } = useCart();
    const navigate = useNavigate();

    // Función para manejar el logout
    const handleLogout = () => {
        const confirmar = window.confirm('¿Estás seguro que quieres cerrar sesión?');
        if (confirmar) {
            hacerLogout();
            window.alert('Sesión cerrada correctamente');
            window.location.href = '/';
        }
        closeUserMenu();
    };

    // Función para manejar clic en opciones del menú
    const handleMenuOptionClick = () => {
        closeUserMenu();
        console.log('Menú cerrado al hacer clic en opción');
    };

    // Función para mostrar/ocultar menú de usuario
    const toggleUserMenu = () => {
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.style.display = userMenu.style.display === 'block' ? 'none' : 'block';
        }
    };

    // Función para cerrar el menú cuando se hace clic fuera
    const closeUserMenu = () => {
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.style.display = 'none';
        }
    };

    // Agregar event listener para cerrar menú al hacer clic fuera
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            const userContainer = document.querySelector('.user-container');
            const userMenu = document.getElementById('userMenu');
            
            if (userContainer && userMenu && !userContainer.contains(event.target)) {
                closeUserMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Función para verificar si el usuario está logueado
    const estaLogueado = () => {
        const userInfo = obtenerInfoUsuario();
        return userInfo.logueado;
    };

    // Función para obtener información del usuario
    const obtenerInfo = () => {
        return obtenerInfoUsuario();
    };

    // Función para manejar click en el icono de usuario
    const handleUserClick = () => {
        if (estaLogueado()) {
            toggleUserMenu();
        } else {
            window.location.href = '/Login';
        }
    };

    // Función para navegar a sección específica
    const navegarASeccion = (seccion) => {
        // Si estamos en la página principal, hacer scroll a la sección
        if (window.location.pathname === '/') {
            const elemento = document.getElementById(seccion);
            if (elemento) {
                elemento.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Si no estamos en la página principal, navegar a ella con la sección
            navigate(`/#${seccion}`);
        }
    };

    return (
        <header className='header'>
            <Link to='/'>
                <div className='logo-container-header'>
                    <img className='logo' src={Logo} alt='logo' />
                   
                </div>
            </Link>

            <div className='links-container-header'>
                <div 
                    className='link-container'
                    onClick={() => navegarASeccion('tienda')}
                    style={{ cursor: 'pointer' }}
                >
                    <p>Tienda</p>
                </div>
                <div 
                    className='link-container'
                    onClick={() => navegarASeccion('nexus-plus')}
                    style={{ cursor: 'pointer' }}
                >
                    <p>NEXUS+</p>
                </div>
            </div>

            <div className='icon-container-header'>
                {/* ✅ Carrito con Link */}
                <Link to="/carrito">
                    <div className='icon-container' style={{ position: 'relative' }}>
                        <img className='icon-header' src={Carrito} alt='icono de carrito' />
                        {getTotalItems() > 0 && (
                            <span 
                                style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    backgroundColor: '#ff4444',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '20px',
                                    height: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '12px',
                                    fontWeight: 'bold'
                                }}
                            >
                                {getTotalItems()}
                            </span>
                        )}
                    </div>
                </Link>

                {/* Usuario con menú desplegable */}
                <div className='user-container' style={{ position: 'relative' }}>
                    <div 
                        className='icon-container' 
                        onClick={handleUserClick}
                        style={{ cursor: 'pointer' }}
                    >
                        <img className='icon-header' src={User} alt='icono de usuario' />
                    </div>
                    
                    {/* Menú desplegable del usuario */}
                    <div 
                        id="userMenu"
                        className='user-menu' 
                    >
                        {/* Mostrar información del usuario si está logueado */}
                        {estaLogueado() && (
                            <>
                                <div>
                                    Hola, {obtenerInfo().nombre}
                                </div>
                                
                                {/* Mostrar opción de Panel Admin si es admin */}
                                {obtenerInfo().tipo === 'admin' && (
                                    <Link to="/Admin" style={{ textDecoration: 'none', color: 'inherit' }} onClick={handleMenuOptionClick}>
                                        <div>
                                            👑 Panel Admin
                                        </div>
                                    </Link>
                                )}
                                
                                {/* Botón Ver Perfil */}
                                <Link to="/User" style={{ textDecoration: 'none', color: 'inherit' }} onClick={handleMenuOptionClick}>
                                    <div>
                                        👤 Ver Perfil
                                    </div>
                                </Link>
                                
                                {/* Botón de logout */}
                                <div onClick={handleLogout}>
                                    🚪 Cerrar sesión
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;