import React from 'react';

const testimonios = [
  {
    id: 1,
    quote: "La Dra. Psicologa me ayudó a enfrentar mis miedos más profundos. Hoy, consigo lidiar con mis emociones de forma saludable y vivir una vida más equilibrada.",
    author: "M. S."
  },
  {
    id: 2,
    quote: "Sufrí con la ansiedad por años, y el tratamiento con la Dra. Psicologa fue esencial para que pudiera encontrar maneras eficaces de gestionar mis síntomas. Me siento más leve y con confianza.",
    author: "P. B."
  },
  {
    id: 3,
    quote: "Nunca imaginé cuánto la terapia con la Dra. Psicologa podría transformar mi visión sobre mí misma. Conseguí desarrollar autoestima y autoconfianza, algo que creía imposible.",
    author: "C. R."
  }
];

const Testimonios = ({ onAgendarClick }) => {
  return (
    <section id="testimonios" className="py-5" style={{ backgroundColor: '#FAF8F5' }}>
      <div className="container py-4">
        <div className="row align-items-center g-5">
          {/* Columna Izquierda: Encabezado y CTA */}
          <div className="col-12 col-lg-5 text-center text-lg-start">
            <span 
              className="text-uppercase fw-bold small d-block mb-2" 
              style={{ color: '#A0806B', letterSpacing: '2.5px' }}
            >
              TESTIMONIOS
            </span>
            <h2 className="display-6 fw-bold mb-3" style={{ fontFamily: 'serif', color: '#4A3B32' }}>
              Mi misión es brindar calidad de vida a través de la salud mental
            </h2>
            <p className="text-muted mb-4">
              Mira a continuación los testimonios de personas que transformaron sus vidas a través de la terapia.
            </p>
            <button 
              className="btn px-4 py-2 text-white fw-medium rounded shadow-sm"
              style={{ backgroundColor: '#A0806B', border: 'none' }}
              onClick={onAgendarClick || (() => window.location.href = '#contacto')}
            >
              AGENDA TU CONSULTA
            </button>
          </div>

          {/* Columna Derecha: Tarjetas de testimonios */}
          <div className="col-12 col-lg-7">
            <div className="row g-3">
              {testimonios.map((item) => (
                <div className="col-12 col-md-4" key={item.id}>
                  <div 
                    className="p-4 rounded-4 h-100 d-flex flex-column justify-content-between shadow-sm"
                    style={{ 
                      backgroundColor: '#EED9C4', 
                      color: '#4A3B32',
                      fontSize: '0.9rem',
                      lineHeight: '1.6'
                    }}
                  >
                    <p className="fst-italic mb-4">"{item.quote}"</p>
                    <p className="fw-bold text-end mb-0">— {item.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonios;
