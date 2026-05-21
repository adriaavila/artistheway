import Link from "next/link"

const artisthewayLinks = [
  { label: "Página principal", href: "https://servicioscreativos.online" },
  { label: "Opciones de pago", href: "#payment-options" },
  { label: "Cómo funciona", href: "#how-it-works" },
  { label: "Pago personalizado", href: "#custom-payment" },
]

const serviciosLinks = [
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
            <span className="grid size-12 place-items-center border-r border-[#1f321f]/35 pr-3 font-serif text-4xl leading-none text-[#142815]">
              SC
            </span>
            <span className="text-xs uppercase leading-4 tracking-[0.14em] text-[#344232]">
              Servicios Creativos
              <br />
              Ecosistema
            </span>
          </div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#344232]">Diseño · Código · IA</p>
          <p className="text-sm text-[#3f463d]">Caracas, Venezuela · art.servicioscreativos.online</p>
        </div>

        <FooterColumn title="Artistheway" links={artisthewayLinks} />
        <FooterColumn title="Servicios Creativos" links={serviciosLinks} />

        <div className="space-y-5 border-t border-[#c9c0ad] pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <p className="text-sm leading-relaxed text-[#3f463d]">
            Artistheway es la rama de pagos de proyecto y arte digital de Servicios Creativos. Pagos claros,
            entregas digitales y soluciones hechas con criterio creativo.
          </p>
          <div className="h-px w-20 bg-[#879071]" />
          <p className="text-xs text-[#66705e]">© 2026 Servicios Creativos. Todos los derechos reservados.</p>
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
