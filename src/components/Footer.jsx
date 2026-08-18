import React from 'react';

const Footer = () => {
  return (
    <footer className="py-5 mt-5 text-center" style={{ backgroundColor: '#EED9C4', color: '#4A3B32' }}>
      <div className="container">
        {/* Marca / Logo */}
        <div className="mb-3">
          <h3 className="h4 fw-bold mb-0" style={{ fontFamily: 'serif' }}>Dra. Psicologa</h3>
          <p className="text-uppercase small mb-0" style={{ letterSpacing: '3px', fontSize: '0.75rem' }}>
            PSICÓLOGA
          </p>
        </div>

        {/* Dirección */}
        <p className="small mb-3 text-muted">
          Bv. San Juan 123, Nueva Córdoba, Córdoba
        </p>

        {/* Separador sutil */}
        <div className="w-25 mx-auto border-top my-3" style={{ borderColor: 'rgba(74, 59, 50, 0.15)' }}></div>

        {/* Legales */}
        <div className="small text-muted" style={{ fontSize: '0.8rem' }}>
          <p className="mb-1">
            © {new Date().getFullYear()} Dr. Psicologia | Todos los Derechos Reservados
          </p>
          <p className="mb-0">
            <a href="#terminos" className="text-muted text-decoration-none me-2">Términos de Uso</a> | 
            <a href="#privacidad" className="text-muted text-decoration-none mx-2">Política de Privacidad</a> | 
            <span>Desarrollado con dedicación</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
