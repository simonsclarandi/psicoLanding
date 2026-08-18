import React from 'react';

const especialidades = [
  'Terapia Cognitivo-Conductual',
  'Trabajo y Carrera',
  'Atención Infantil',
  'Terapia de Pareja',
  'Burnout',
  'Borderline',
  'Terapia Dialéctico-Conductual'
];

const Especialidades = () => {
  return (
    <section id="especialidades" className="container py-5 text-center">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <h2 className="vero-title mb-3">Mis Especialidades</h2>
          <p className="text-muted mb-5">
            Cada persona es única, por eso ofrezco diferentes enfoques terapéuticos para atender las diversas necesidades de mis pacientes.
          </p>
        </div>
      </div>
      
      <div className="d-flex flex-wrap justify-content-center gap-3 mx-auto" style={{ maxWidth: '800px' }}>
        {especialidades.map((especialidad, index) => (
          <span 
            key={index} 
            className="hover-especialidad badge rounded-pill fw-normal text-dark border px-4 py-2"
            style={{ 
              backgroundColor: '#FAF8F5', // Color similar al fondo de la imagen
              borderColor: '#E6DCCF', 
              fontSize: '0.95rem',
              letterSpacing: '0.3px'
            }}
          >
            {especialidad}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Especialidades;
