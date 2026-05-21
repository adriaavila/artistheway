import Link from "next/link"
import { ArrowUpRight, Menu } from "lucide-react"

const navItems = [
  { label: "Página principal", href: "https://servicioscreativos.online" },
  { label: "Opciones de pago", href: "#payment-options" },
  { label: "Cómo funciona", href: "#how-it-works" },
  { label: "Pago personalizado", href: "#custom-payment" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#c9c0ad] bg-[#f6f1e6]/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Artistheway por Servicios Creativos">
          <span className="grid size-11 shrink-0 place-items-center border-r border-[#1f321f]/35 pr-3 font-serif text-3xl leading-none text-[#142815]">
            SC
          </span>
          <span className="min-w-0">
            <span className="block font-serif text-2xl leading-none text-[#142815] md:text-3xl">Artistheway</span>
            <span className="block text-xs leading-5 text-[#344232]">por Servicios Creativos</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[#273225] lg:flex" aria-label="Navegacion principal">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#payment-options" className="studio-button studio-button--solid">
            <span>Pagar con Stripe</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <details className="relative md:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center border border-[#9d967f] text-[#142815] [&::-webkit-details-marker]:hidden">
            <Menu className="size-5" aria-hidden="true" />
            <span className="sr-only">Abrir menú</span>
          </summary>
          <div className="absolute right-0 top-14 w-[min(84vw,21rem)] border border-[#9d967f] bg-[#f6f1e6] p-4 shadow-2xl">
            <nav className="grid gap-2 text-sm text-[#273225]" aria-label="Navegacion movil">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="border-b border-[#d7cfbe] py-3">
                  {item.label}
                </Link>
              ))}
              <a href="#payment-options" className="studio-button studio-button--solid mt-2 w-full">
                <span>Pagar con Stripe</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        </details>
      </div>
    </header>
  )
}
