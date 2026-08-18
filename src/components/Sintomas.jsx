import React from 'react';

const sintomas = [
  'Sentimiento de angustia persistente',
  'Problemas en las relaciones',
  'Falta de control emocional',
  'Pensamientos intrusivos',
  'Problemas de sueño',
  'Traumas persistentes',
  'Cambios de humor',
  'Estrés sin control',
  'Tristeza constante',
  'Baja autoestima'
];

const Sintomas = () => {
  return (
    <section 
      id="sintomas" 
      className="py-5" 
      style={{ 
        backgroundColor: '#8C7462', 
        color: '#FFFFFF' 
      }}
    >
      <div className="container py-4">
        <div className="row align-items-center g-5">
          {/* Columna Izquierda: Título y Descripción */}
          <div className="col-12 col-lg-5">
            <h2 className="display-6 fw-bold mb-4" style={{ fontFamily: 'serif' }}>
              Entiende cómo la <span style={{ textDecoration: 'underline', textUnderlineOffset: '6px' }}>terapia</span> puede ayudarte
            </h2>
            <p className="lead fs-6 opacity-75 mb-4">
              Puedes estar preguntándote si es el momento adecuado para buscar ayuda psicológica. Aquí te comparto algunas <strong>señales</strong> que indican la necesidad de una consulta.
            </p>
            <div className="d-flex align-items-center gap-2 opacity-75">
              <span>Desliza para ver más</span>
              <span className="fs-5">→</span>
            </div>
          </div>

          {/* Columna Derecha: Lista de síntomas estilo pastilla/botón */}
          <div className="col-12 col-lg-7">
            <div className="d-flex flex-column gap-2" style={{ maxWidth: '480px', margin: '0 auto' }}>
              {sintomas.map((sintoma, index) => (
                <div 
                  key={index} 
                  className="hover-sintoma py-2 px-4 rounded text-center shadow-sm"
                  style={{ 
                    backgroundColor: 'rgba(0, 0, 0, 0.22)', 
                    color: '#FAF8F5',
                    fontSize: '0.95rem',
                    letterSpacing: '0.3px',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}
                >
                  {sintoma}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sintomas;
