import React from 'react';

const Contacto = () => {
  const whatsappNumber = "5493517661740";
  const emailAddress = "contacto@Psicologia.com.ar";

  const handleWhatsapp = () => {
    const msg = encodeURIComponent("¡Hola! Me gustaría coordinar una sesión psicológica.");
    window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, '_blank');
  };

  const handleEmail = () => {
    window.location.href = `mailto:${emailAddress}?subject=Consulta%20por%20sesión%20psicológica`;
  };

  return (
    <section id="contacto" className="container py-5">
      <div className="row g-5 align-items-center">
        {/* Columna Izquierda: Mockup de Mapa en Teléfono */}
        <div className="col-12 col-md-5 text-center">
          <div 
            className="p-2 bg-dark rounded-5 shadow-lg mx-auto" 
            /* Agregamos un height fijo de 450px para evitar el colapso */
            style={{ width: '100%', maxWidth: '280px', height: '450px', border: '6px solid #2B2B2B' }}
          >
            {/* Quitamos las clases de ratio y usamos w-100 h-100 */}
            <div className="rounded-4 overflow-hidden w-100 h-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.9048257289173!2d-64.1861368234146!3d-31.416748196270536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94329902eb0b2faf%3A0x4382bb478dc6e982!2sPlaza%20San%20Mart%C3%ADn!5e0!3m2!1ses-419!2sar!4v1787064067260!5m2!1ses-419!2sar" 
                title="Ubicación Consultorio"
                /* Forzamos al iframe a tomar el 100% del contenedor padre */
                style={{ border: 0, width: '100%', height: '100%' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
          <p className="text-muted small mt-2 mb-0 fst-italic">
            *Haz clic en el mapa para calcular tu ruta hasta el consultorio.
          </p>
        </div>

        {/* Columna Derecha: Canales de Atención */}
        <div className="col-12 col-md-7">
          <span 
            className="text-uppercase fw-bold small d-block mb-2" 
            style={{ color: '#A0806B', letterSpacing: '2.5px' }}
          >
            ENTRE EN CONTACTO
          </span>
          <h2 className="display-6 fw-bold mb-4" style={{ fontFamily: 'serif', color: '#4A3B32' }}>
            Agende ahora su consulta
          </h2>

          <div className="d-flex flex-column gap-3" style={{ maxWidth: '520px' }}>
            {/* Opción WhatsApp */}
            <div 
              className="p-3 rounded-3 border d-flex align-items-center gap-3 bg-white shadow-sm"
              style={{ cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={handleWhatsapp}
            >
              <div 
                className="rounded-circle d-flex align-items-center justify-content-center p-3"
                style={{ backgroundColor: '#FAF4EF', color: '#8C7462', fontSize: '1.4rem' }}
              >
                💬
              </div>
              <div>
                <h6 className="mb-1 fw-bold text-dark">Atención por WhatsApp</h6>
                <p className="mb-0 text-muted small">Haz clic aquí y ponte en contacto para agendar tu sesión</p>
              </div>
            </div>

            {/* Opción Email */}
            <div 
              className="p-3 rounded-3 border d-flex align-items-center gap-3 bg-white shadow-sm"
              style={{ cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={handleEmail}
            >
              <div 
                className="rounded-circle d-flex align-items-center justify-content-center p-3"
                style={{ backgroundColor: '#FAF4EF', color: '#8C7462', fontSize: '1.4rem' }}
              >
                ✉️
              </div>
              <div>
                <h6 className="mb-1 fw-bold text-dark">Atención por Email</h6>
                <p className="mb-0 text-muted small">Haz clic aquí y envía un correo a {emailAddress}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
