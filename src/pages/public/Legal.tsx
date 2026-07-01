interface LegalProps {
  page: 'aviso-legal' | 'privacidad' | 'cookies';
}

const legalContent: Record<LegalProps['page'], { title: string; paragraphs: string[] }> = {
  'aviso-legal': {
    title: 'Aviso legal',
    paragraphs: [
      'En cumplimiento de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa que el titular del presente sitio web es Escultor Carballo, con NIF 12345678-A, domiciliado en Polígono de Barreiros, 33 A, 32911 San Cibrao das Viñas, Ourense. El correo electrónico de contacto es info@escultorcarballo.com y el teléfono de atención al cliente es el 627 558 710.',
      'El acceso y uso de este sitio web atribuye a quien lo realiza la condición de usuario, aceptando, desde dicho acceso y/o uso, las presentes condiciones generales de uso. El usuario se compromete a hacer un uso adecuado de los contenidos y servicios que Escultor Carballo ofrece a través de su sitio web y a no emplearlos para, entre otros: incurrir en actividades ilícitas, ilegales o contrarias a la buena fe y al orden público; difundir contenidos o propaganda de naturaleza racista, xenófoba, pornográfica, de apología del terrorismo o atentatoria contra los derechos humanos.',
      'Escultor Carballo no se hace responsable de los daños o perjuicios de cualquier tipo que pudieran ocasionarse por el uso de la información y servicios incluidos en este sitio web. La reproducción, distribución, comunicación pública y, en general, cualquier acto de explotación total o parcial de los contenidos de este sitio web requiere la autorización expresa y por escrito de Escultor Carballo. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Ourense, renunciando expresamente a cualquier otro fuero que pudiera corresponderles.',
    ],
  },
  'privacidad': {
    title: 'Política de privacidad',
    paragraphs: [
      'Escultor Carballo, como responsable del tratamiento, le informa que sus datos personales serán tratados con la finalidad de gestionar las solicitudes de encargo recibidas a través del formulario web, mantener la comunicación con el cliente durante el proceso de elaboración de la obra y, en su caso, enviar información comercial sobre nuestros servicios. La base jurídica del tratamiento es el consentimiento prestado al marcar la casilla de aceptación y la ejecución de un contrato o solicitud a medida.',
      'Los datos personales proporcionados se conservarán durante el tiempo necesario para cumplir con la finalidad para la que se recogen y, posteriormente, durante los plazos legalmente establecidos. En ningún caso los datos serán cedidos a terceros sin consentimiento expreso, salvo en los casos previstos por la ley. Escultor Carballo no realiza transferencias internacionales de datos.',
      'El usuario tiene derecho a acceder a sus datos personales, rectificarlos si son inexactos o solicitar su supresión cuando los datos ya no sean necesarios, así como oponerse al tratamiento, solicitar la limitación del mismo y ejercer su derecho a la portabilidad. Para ejercer estos derechos puede dirigirse por escrito a Escultor Carballo, Polígono de Barreiros 33 A, 32911 San Cibrao das Viñas (Ourense), o al correo electrónico info@escultorcarballo.com, adjuntando copia de un documento identificativo. Asimismo, puede presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) si considera que sus derechos han sido vulnerados.',
    ],
  },
  'cookies': {
    title: 'Política de cookies',
    paragraphs: [
      'Este sitio web utiliza cookies propias y de terceros para mejorar la experiencia de navegación del usuario, analizar el tráfico del sitio y personalizar el contenido. Las cookies son pequeños archivos de texto que se almacenan en el dispositivo del usuario y permiten reconocerlo en visitas posteriores. Escultor Carballo utiliza cookies técnicas estrictamente necesarias para el funcionamiento del sitio, así como cookies analíticas que solo se activan tras el consentimiento del usuario.',
      'El usuario puede gestionar sus preferencias de cookies en cualquier momento a través de la configuración de su navegador. Si desactiva las cookies técnicas, es posible que algunas funcionalidades del sitio web dejen de funcionar correctamente. Las cookies analíticas, gestionadas a través de herramientas como Google Analytics, recopilan información anónima sobre cómo los visitantes utilizan el sitio, permitiendo a Escultor Carballo mejorar continuamente la experiencia de usuario.',
      'Para obtener más información sobre el uso de cookies en este sitio web, puede contactar con Escultor Carballo a través del correo electrónico info@escultorcarballo.com o del teléfono 627 558 710. Asimismo, puede consultar la guía sobre el uso de cookies publicada por la Agencia Española de Protección de Datos (AEPD) en su sitio web oficial. Esta política de cookies puede ser actualizada en cualquier momento para adaptarse a las novedades legislativas o a los cambios en los servicios del sitio web.',
    ],
  },
};

export default function Legal({ page }: LegalProps) {
  const content = legalContent[page];

  return (
    <div className="bg-background">
      <div className="max-w-3xl mx-auto px-6 py-20 md:py-28">
        {/* Breadcrumb */}
        <nav className="mb-8" aria-label="Navegación">
          <a href="/" className="text-xs font-sans uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors" style={{ letterSpacing: '0.12em' }}>
            Inicio
          </a>
          <span className="text-xs font-sans text-muted-foreground mx-2">/</span>
          <span className="text-xs font-sans uppercase tracking-widest text-gold" style={{ letterSpacing: '0.12em' }}>
            {content.title}
          </span>
        </nav>

        <span className="greca-rule" />
        <p className="overline-label mb-3">Información legal</p>
        <h1 className="font-display text-4xl md:text-5xl text-foreground mb-10">{content.title}</h1>

        <div className="space-y-6">
          {content.paragraphs.map((paragraph, i) => (
            <p key={i} className="font-sans text-sm md:text-base text-foreground/75 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-stone-border">
          <p className="font-sans text-xs text-muted-foreground">
            Última actualización: enero de 2025 · Escultor Carballo · Polígono de Barreiros 33 A, San Cibrao das Viñas, Ourense
          </p>
        </div>
      </div>
    </div>
  );
}
