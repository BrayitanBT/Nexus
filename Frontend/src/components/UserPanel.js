import React, { useState } from 'react';
import { obtenerInfoUsuario } from '../servicios/auth';
import MisFacturas from './MisFacturas';

const UserPanel = () => {
  const [vistaActiva, setVistaActiva] = useState('panel');
  const userInfo = obtenerInfoUsuario();
  
  return (
    <div>
      {vistaActiva === 'panel' && (
        <div style={{
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          margin: '20px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              backgroundColor: '#007bff',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              color: 'white',
              marginRight: '15px'
            }}>
              👤
            </div>
            <div>
              <h2 style={{ margin: '0', color: '#333' }}>
                {userInfo.logueado ? userInfo.nombre : 'Usuario'}
              </h2>
              <p style={{ margin: '5px 0 0 0', color: '#666' }}>
                {userInfo.logueado ? userInfo.tipo : 'No logueado'}
              </p>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px'
          }}>
            <div style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              cursor: 'pointer',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>📚 Mis Juegos</h3>
              <p style={{ margin: '0', color: '#666' }}>0 juegos en tu biblioteca</p>
            </div>

            <div 
              style={{
                backgroundColor: 'white',
                padding: '15px',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              onClick={() => window.location.href = '/carrito'}
            >
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>🛒 Carrito</h3>
              <p style={{ margin: '0', color: '#666' }}>0 items en el carrito</p>
            </div>

            <div 
              style={{
                backgroundColor: 'white',
                padding: '15px',
                borderRadius: '8px',
                border: '1px solid #e0e0e0',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              onClick={() => setVistaActiva('facturas')}
            >
              <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>📄 Mis Facturas</h3>
              <p style={{ margin: '0', color: '#666' }}>Historial de compras</p>
            </div>
          </div>
        </div>
      )}
      
      {vistaActiva === 'facturas' && (
        <div>
          <button 
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '8px',
              cursor: 'pointer',
              margin: '20px',
              fontSize: '14px',
              fontWeight: '500'
            }}
            onClick={() => setVistaActiva('panel')}
          >
            ← Volver al Panel
          </button>
          <MisFacturas />
        </div>
      )}
    </div>
  );
};

export default UserPanel; 