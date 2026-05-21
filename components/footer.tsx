import Link from "next/link"
import Image from "next/image"

const artisthewayLinks = [
  { label: "Galería", href: "/#payment-options" },
  { label: "Cómo funciona", href: "/#how-it-works" },
  { label: "Pagos freelance", href: "/freelance" },
  { label: "Estudio Creativv", href: "https://servicioscreativos.online" },
]

const creativvLinks = [
  { label: "Página principal", href: "https://servicioscreativos.online" },
  { label: "Servicios", href: "https://servicioscreativos.online/#servicios" },
  { label: "Proyectos", href: "https://servicioscreativos.online/#proyectos" },
  { label: "Contacto", href: "https://servicioscreativos.online/#contacto" },
]

export function Footer() {
  return (
    <footer className="border-t border-[#c9c0ad] bg-[#f6f1e6]">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-10 md:grid-cols-[1.25fr_1fr_1fr_1.1fr] md:px-8">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <Image
              src="/images/artistheway-logo.png"
              alt="Artistheway"
              width={48}
              height={48}
              className="size-12 shrink-0 object-contain"
            />
            <span className="border-l border-[#1f321f]/30 pl-3 text-xs uppercase leading-4 tracking-[0.14em] text-[#344232]">
              Artistheway
              <br />
              por Creativv
            </span>
          </div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#344232]">Diseño · Código · IA</p>
          <p className="text-sm text-[#3f463d]">Caracas, Venezuela · art.servicioscreativos.online</p>
        </div>

        <FooterColumn title="Artistheway" links={artisthewayLinks} />
        <FooterColumn title="Creativv" links={creativvLinks} />

        <div className="space-y-5 border-t border-[#c9c0ad] pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <p className="text-sm leading-relaxed text-[#3f463d]">
            Artistheway es la galería de arte digital de Creativv. También usamos esta plataforma para procesar
            pagos freelance con clientes del estudio.
          </p>
          <div className="h-px w-20 bg-[#879071]" />
          <p className="text-xs text-[#66705e]">© 2026 Creativv. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: Array<{ label: string; href: string }>
}) {
  return (
    <div className="border-t border-[#c9c0ad] pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
      <h3 className="mb-4 text-xs uppercase tracking-[0.2em] text-[#142815]">{title}</h3>
      <ul className="space-y-2 text-sm text-[#3f463d]">
        {links.map((link) => (
          <li key={`${title}-${link.href}`}>
            <Link href={link.href} className="hover:text-[#294b2f]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
