import Image from "next/image";
import { Oswald, Roboto_Condensed } from "next/font/google";

import amtBanner from "@/img/decor/reforma.png";
import amtLogo from "@/img/empresa/logo-amt.png";

const heading = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Home() {
  return (
    <div className="legacy-page">
      <header className="legacy-hero">
        <Image
          src={amtBanner}
          alt="Herramientas para alquiler"
          fill
          className="legacy-hero-image"
          priority
        />
        <div className="legacy-hero-overlay" />

        <div className="legacy-brand reveal" style={{ animationDelay: "80ms" }}>
          <Image
            src={amtLogo}
            alt="Alquiler Martin Tools"
            width={292}
            height={232}
            className="legacy-brand-image"
          />
        </div>

        <div className={`${body.className} legacy-search reveal`} style={{ animationDelay: "140ms" }}>
          <input type="text" placeholder="Buscar productos..." />
          <select defaultValue="all">
            <option value="all">Todas las categorias</option>
            <option value="obra">Obra y construccion</option>
            <option value="metal">Taller y metal</option>
            <option value="jardin">Jardin y exterior</option>
          </select>
          <button type="button" aria-label="Buscar">
            Buscar
          </button>
        </div>
      </header>

      <nav className={`${body.className} legacy-nav`}>
        <a href="#" className="active">Inicio</a>
        <a href="#">La empresa</a>
        <a href="#">Tienda</a>
        <a href="#">Repuestos</a>
        <a href="#">Mantenimiento</a>
        <a href="#">Contactenos</a>
      </nav>

      <main className="legacy-main">
        <section className="legacy-content-grid">
          <article className="legacy-primary reveal" style={{ animationDelay: "120ms" }}>
            <h1 className={`${heading.className} legacy-title`}>Herramientas y Maquinarias</h1>
            <p className={`${body.className} legacy-intro`}>
              Alquiler de herramientas y maquinarias para limpieza, jardineria y construccion.
            </p>

            <div className="legacy-tools-media">
              <h2 className={`${heading.className} legacy-subtitle`}>Categorias Destacadas</h2>
              <div className={`${body.className} legacy-catalog-grid`}>
                <article>
                  <h3>Obra y Construccion</h3>
                  <p>Cortadoras, mezcladoras, demoledores y equipo de movimiento.</p>
                </article>
                <article>
                  <h3>Taller y Metal</h3>
                  <p>Soldadoras, compresores, amoladoras y herramientas electricas.</p>
                </article>
                <article>
                  <h3>Jardin y Exterior</h3>
                  <p>Desmalezadoras, motosierras, hidrolavadoras y mantenimiento.</p>
                </article>
                <article>
                  <h3>Limpieza Profesional</h3>
                  <p>Aspiradoras industriales y equipos de limpieza para obra.</p>
                </article>
              </div>
            </div>

            <p className={`${body.className} legacy-sign`}>Alquiler Martin Tools</p>

            <div className="legacy-badge-row">
              <Image
                src={amtLogo}
                alt="Sello Alquiler Martin Tools"
                width={370}
                height={120}
                className="legacy-badge"
              />
            </div>
          </article>

          <aside className="legacy-sidebar reveal" style={{ animationDelay: "200ms" }}>
            <section className="sidebar-box">
              <h2 className={`${heading.className} sidebar-title`}>Entradas recientes</h2>
              <ul className={`${body.className} sidebar-links`}>
                <li><a href="#">Desde la comodidad On-line</a></li>
                <li><a href="#">Alquiler de Herramientas y Equipos</a></li>
              </ul>
            </section>

            <section className="sidebar-box">
              <h2 className={`${heading.className} sidebar-title`}>Categorias del producto</h2>
              <select className={body.className} defaultValue="all">
                <option value="all">Selecciona una categoria</option>
                <option value="obra">Obra y construccion</option>
                <option value="metal">Taller y metal</option>
                <option value="jardin">Jardin y exterior</option>
              </select>
            </section>
          </aside>
        </section>

        <section className="legacy-background-band" aria-hidden="true">
          <div className="legacy-bottom-mark">
            <Image src={amtLogo} alt="Alquiler Martin Tools emblema" width={180} height={140} />
          </div>
        </section>
      </main>

      <footer className={`${body.className} legacy-footer`}>
        <div className="legacy-footer-inner">
          <div className="legacy-footer-block">
            <h2>Contacto</h2>
            <p>Telefono: +58 412 000 0000</p>
            <p>Email: contacto@alquilermartintools.com</p>
            <p>Direccion: Av. Principal, Zona Industrial</p>
          </div>

          <div className="legacy-footer-block">
            <h2>Horario</h2>
            <p>Lunes a Viernes: 7:30 AM - 6:00 PM</p>
            <p>Sabados: 8:00 AM - 2:00 PM</p>
            <p>Domingos: Cerrado</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
