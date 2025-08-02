import React, { useState, useEffect } from 'react';
import { obtenerTodasFacturas, obtenerFacturasPagadas, obtenerDetallesFactura } from '../servicios/facturas';
import '../assests/css/FacturasPanel.css';

const FacturasPanel = () => {
  const [facturas, setFacturas] = useState([]);
  const [facturaSeleccionada, setFacturaSeleccionada] = useState(null);
  const [detallesFactura, setDetallesFactura] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [filtro, setFiltro] = useState('todas'); // 'todas' o 'pagadas'

  useEffect(() => {
    cargarFacturas();
  }, [filtro]);

  const cargarFacturas = async () => {
    setCargando(true);
    let resultado;
    
    if (filtro === 'pagadas') {
      resultado = await obtenerFacturasPagadas();
    } else {
      resultado = await obtenerTodasFacturas();
    }
    
    if (resultado.exito) {
      setFacturas(resultado.facturas);
    } else {
      console.error('Error al cargar facturas:', resultado.mensaje);
    }
    setCargando(false);
  };

  const handleVerDetalles = async (facturaId) => {
    const resultado = await obtenerDetallesFactura(facturaId);
    
    if (resultado.exito) {
      setDetallesFactura(resultado.detalles);
      setFacturaSeleccionada(facturas.find(f => f.Id_factura === facturaId));
      setMostrarDetalles(true);
    } else {
      window.alert('Error al cargar detalles: ' + resultado.mensaje);
    }
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const obtenerEstadoColor = (estado) => {
    switch (estado) {
      case 'pendiente':
        return 'estado-pendiente';
      case 'pagado':
        return 'estado-pagado';
      default:
        return 'estado-default';
    }
  };

  const calcularTotalFactura = (detalles) => {
    return detalles.reduce((total, item) => {
      return total + (parseFloat(item.Precio) * item.Cantidad);
    }, 0);
  };

  return (
    <div className="facturas-panel">
      <div className="main-header">
        <div>
          <h2>📄 Gestión de Facturas</h2>
          <p>Administra todas las facturas del sistema</p>
        </div>
        <div className="filtros">
          <button 
            className={`filtro-btn ${filtro === 'todas' ? 'activo' : ''}`}
            onClick={() => setFiltro('todas')}
          >
            Todas las Facturas
          </button>
          <button 
            className={`filtro-btn ${filtro === 'pagadas' ? 'activo' : ''}`}
            onClick={() => setFiltro('pagadas')}
          >
            Solo Pagadas
          </button>
        </div>
      </div>
      
      {cargando ? (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <p>Cargando facturas...</p>
        </div>
      ) : facturas.length === 0 ? (
        <p>No hay facturas para mostrar.</p>
      ) : (
        <>
          <div className="facturas-lista">
            {facturas.map((factura) => (
              <div key={factura.Id_factura} className="factura-card">
                <div className="factura-header">
                  <h3>Factura #{factura.Id_factura}</h3>
                  <span className={`estado ${obtenerEstadoColor(factura.Estado)}`}>
                    {factura.Estado.toUpperCase()}
                  </span>
                </div>
                
                <div className="factura-info">
                  <p><strong>Cliente:</strong> {factura.Nombre_usuario}</p>
                  <p><strong>Email:</strong> {factura.Email}</p>
                  <p><strong>Fecha:</strong> {formatearFecha(factura.Fecha)}</p>
                  {factura.Tipo_pago && (
                    <p><strong>Método de pago:</strong> {factura.Tipo_pago}</p>
                  )}
                  {factura.Cantidad_pago && (
                    <p><strong>Total pagado:</strong> ${factura.Cantidad_pago}</p>
                  )}
                </div>
                
                <button 
                  className="btn-detalles"
                  onClick={() => handleVerDetalles(factura.Id_factura)}
                >
                  👁️ Ver Detalles
                </button>
              </div>
            ))}
          </div>

          {/* Modal de detalles */}
          {mostrarDetalles && facturaSeleccionada && (
            <div className="modal-overlay" onClick={() => setMostrarDetalles(false)}>
              <div className="modal-detalles" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Detalles de Factura #{facturaSeleccionada.Id_factura}</h3>
                  <button 
                    className="btn-cerrar"
                    onClick={() => setMostrarDetalles(false)}
                  >
                    ×
                  </button>
                </div>
                
                <div className="detalles-content">
                  <div className="info-factura">
                    <p><strong>Cliente:</strong> {facturaSeleccionada.Nombre_usuario}</p>
                    <p><strong>Email:</strong> {facturaSeleccionada.Email}</p>
                    <p><strong>Estado:</strong> {facturaSeleccionada.Estado}</p>
                    <p><strong>Fecha:</strong> {formatearFecha(facturaSeleccionada.Fecha)}</p>
                    {facturaSeleccionada.Tipo_pago && (
                      <p><strong>Método de pago:</strong> {facturaSeleccionada.Tipo_pago}</p>
                    )}
                  </div>
                  
                  <div className="productos-lista">
                    <h4>Productos:</h4>
                    {detallesFactura.map((producto, index) => (
                      <div key={index} className="producto-item">
                        <div className="producto-info">
                          <h5>{producto.Nombre_videojuego}</h5>
                          <p>{producto.Descripcion}</p>
                          <p><strong>Categoría:</strong> {producto.Categoria}</p>
                        </div>
                        <div className="producto-precio">
                          <p><strong>Cantidad:</strong> {producto.Cantidad}</p>
                          <p><strong>Precio unitario:</strong> ${producto.Precio}</p>
                          <p><strong>Subtotal:</strong> ${(producto.Precio * producto.Cantidad).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="total-factura">
                    <h4>Total: ${calcularTotalFactura(detallesFactura).toFixed(2)}</h4>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default FacturasPanel; 