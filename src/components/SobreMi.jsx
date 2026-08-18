import React from 'react';

const SobreMi = () => {
  const data = {
    name: "Dra. Psicologa",
    university: "la Universidad Nacional de Córdoba",
    experienceYears: 8,
    specialty: "Terapias Conductuales",
    image: "/PsicoIA.png"
  };

  return (
    <section id="sobre-mi" className="py-5" style={{ backgroundColor: '#FDFBF7' }}>
      <div className="container py-4">
        <div className="row align-items-center g-5">
          {/* Columna Izquierda: Imagen */}
          <div className="col-12 col-md-5 text-center">
            <div className="position-relative d-inline-block">
              <img 
                src={data.image} 
                alt={data.name} 
                className="rounded-4 shadow-sm img-fluid"
                style={{ 
                  maxHeight: '480px', 
                  objectFit: 'cover',
                  border: '8px solid #FFFFFF'
                }}
              />
            </div>
          </div>

          {/* Columna Derecha: Texto descriptivo */}
          <div className="col-12 col-md-7">
            <span 
              className="text-uppercase fw-bold small d-block mb-2" 
              style={{ color: '#A0806B', letterSpacing: '2.5px' }}
            >
              SOBRE MÍ
            </span>
            <h2 className="h1 mb-4" style={{ fontFamily: 'serif', color: '#4A3B32' }}>
              ¡Un placer! Soy {data.name}
            </h2>
            <p className="text-muted mb-3" style={{ lineHeight: '1.7' }}>
              Con {data.experienceYears} años de experiencia en el área de la psicología, soy graduada/o por {data.university} y especialista en <strong>{data.specialty}</strong>. Mi trayectoria profesional está marcada por el compromiso de ofrecer una atención <strong>ética y personalizada</strong>, enfocada en las necesidades de cada paciente.
            </p>
            <p className="text-muted mb-0" style={{ lineHeight: '1.7' }}>
              Creo en un enfoque integrador, que combina diferentes técnicas terapéuticas para ofrecer el soporte más adecuado a cada situación. Mi misión es ayudar a los pacientes a encontrar caminos para <strong>superar sus desafíos emocionales y alcanzar una vida plena y satisfactoria</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Cinta separadora inferior */}
      <div 
        className="w-100 py-2 text-center text-uppercase fw-semibold mt-4" 
        style={{ 
          backgroundColor: '#E7D5C7', 
          color: '#5C4A3E', 
          letterSpacing: '3px',
          fontSize: '0.85rem'
        }}
      >
        ATENCIÓN PRESENCIAL &nbsp;&nbsp; &bull; &nbsp;&nbsp; ATENCIÓN ONLINE
      </div>
    </section>
  );
};

export default SobreMi;
