import React, { useEffect, useRef } from 'react';
import Mintapp from './img/img.jpg'
import Typed from 'typed.js'
import { motion,transform } from 'motion/react';

function Index() {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["MintApp"],
      typeSpeed: 70,
      backSpeed: 70,
      loop: true,
      showCursor: false,
    });
    return () => typed.destroy();
  }, []);

  // 🔹 Lógica para descargar el APK
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/app-release.apk";   
    link.download = "MintApp.apk";
    link.click();
  };

  return (
    <div className="header" id="home">
      <div className="container header-container position-relative">
        <div className="row align-items-center">
          {/* Texto */}
          <motion.div className="col-lg-6 col-md-12"
          initial= {{opacity: 0, x: -500}}
          animate= {{opacity: 1, x: 0,}}
          transition={{
            duration:1.5,
            delay:0.6,
          }}>
            <div className="header-content">
              <h1 className="text" ref={el}></h1>
              <p>
                Prototipo de guía digital. Acerca tu teléfono a las tarjetas NFC o escanea códigos QR para acceder a información detallada e imágenes. Perfecto para aprender historia de forma interactiva. Este prototipo permite probar la implementación de NFC en aplicaciones móviles.
              </p>
              <div className="hero-btn mt-4">
                <button 
                  className="btn hire-btn" 
                  onClick={handleDownload}  
                >
                  Descargar Apk
                </button>
              </div>
            </div>
          </motion.div>

          {/* Imagen dentro de teléfono animado 3D */}
          <motion.div className="col-lg-6 col-md-12 position-relative header-image-wrap"
          initial= {{opacity: 0, x: 500}}
          animate= {{opacity: 1, x: 0,}}
          transition={{
            duration:1.2,
            delay:0.6,
          }}>
            <div className="phone-frame rotate-3d">
              <div className="phone-screen">
                <img src={Mintapp} className="img-fluid" alt="App preview" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}

export default Index;
