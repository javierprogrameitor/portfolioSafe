export function Contact() {
  const links = [
    {
      label: "GitHub",
      value: "javierprogrameitor",
      href: "https://github.com/javierprogrameitor",
      badge: "Repos",
    },
    {
      label: "Demo referente, para entrar:  Usuario: prueba@gmail.com ; Contraseña: zxcvb123",
      value: "APPINFOEX (Vercel)",
      href: "https://appinfoex.vercel.app/",
      badge: "Live",

    },
      {
      label: "Portfolio Javyprogrameitor",
      value: "Proyect Deliveries",
      href: "https://javyprogrameitor.github.io/Portfolio/",
      badge: "Repos",

    },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Contacto
          </h2>
          <p className="mt-3 text-base font-semibold text-slate-600">
            Para mantener el proceso dentro de la plataforma, estoy disponible para coordinar por Malt.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card principal */}
          <div className="text-center card lg:col-span-1 bg-white/70 backdrop-blur border border-black/5 shadow-xl">
            <div className="card-body">
              <div className="mt-2 space-y-2 text-sm font-semibold text-slate-700">
                <h3 className="text-xl font-extrabold mb-5">Datos</h3>
                <p>
                  <span className="font-extrabold">Ubicación:</span> España
                </p>
                <p>
                  <span className="font-extrabold">Inglés:</span> B2
                </p>
                <p>
                  <span className="font-extrabold">Modalidad:</span> remoto
                </p>
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <a
                  className="btn btn-neutral text-white font-extrabold rounded-xl"
                  href="#projects"
                >
                  Ver proyectos
                </a>

                <a
                  className="btn btn-neutral text-white font-extrabold rounded-xl"
                  href="#about"
                >
                  Sobre mí
                </a>
              </div>

              <p className="mt-6 text-sm font-semibold text-slate-600">
                Si estás viendo este enlace desde Malt, escríbeme por el chat de la plataforma y coordinamos la reunión.
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-black/5 bg-white/60 backdrop-blur p-5 shadow-sm transition hover:shadow-xl hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-extrabold text-slate-500">
                      {l.label}
                    </div>
                    <div className="mt-1 text-lg font-extrabold text-slate-900 break-all">
                      {l.value}
                    </div>
                  </div>
                  <span className="badge badge-outline font-extrabold">
                    {l.badge}
                  </span>
           
                </div>

                <div className="mt-4 text-sm font-semibold text-slate-600 group-hover:text-slate-800">
                  Abrir →
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
