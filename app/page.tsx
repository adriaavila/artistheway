import Link from "next/link"
import { ArrowUpRight, Check, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { artProducts } from "@/lib/products"

const mainSiteUrl = "https://servicioscreativos.online"
const customPaymentHref =
  "mailto:hola@creativv.studio?subject=Solicitud%20de%20link%20Stripe%20personalizado&body=Hola%20Servicios%20Creativos%2C%20quiero%20solicitar%20un%20link%20Stripe%20personalizado%20para%20mi%20proyecto."

const trustPoints = [
  {
    title: "Arte digital original",
    text: "Piezas creadas en estudio. Archivos JPG en alta resolución, listos para imprimir o usar digitalmente.",
    icon: Sparkles,
  },
  {
    title: "Pagos seguros con Stripe",
    text: "Compra directa con Stripe Checkout. Sin carrito, sin crear cuenta, sin pasos innecesarios.",
    icon: ShieldCheck,
  },
  {
    title: "Descarga inmediata",
    text: "Al completar el pago recibes acceso al archivo desde la página de confirmación y por email.",
    icon: LockKeyhole,
  },
]

const steps = [
  "Elige la pieza que te guste",
  "Paga seguro con Stripe Checkout",
  "Descarga el archivo en alta resolución",
  "Imprime, enmarca o úsala como wallpaper",
]

const faqs = [
  {
    question: "¿Qué recibo al comprar?",
    answer:
      "Un archivo JPG en alta resolución (300 DPI), listo para imprimir hasta 24×36 pulgadas o usar digitalmente.",
  },
  {
    question: "¿La compra es para uso personal o comercial?",
    answer:
      "Uso personal por defecto. Para licencias comerciales escríbenos y armamos un acuerdo adecuado.",
  },
  {
    question: "¿Cómo recibo el archivo?",
    answer:
      "Después del pago, Stripe te lleva a la página de confirmación con el link de descarga. También enviamos copia por email.",
  },
  {
    question: "¿Aceptan tarjetas internacionales?",
    answer: "Sí. Stripe procesa tarjetas de crédito y débito de la mayoría de países.",
  },
  {
    question: "¿Hacen trabajos por encargo?",
    answer:
      "Sí. Servicios Creativos diseña arte, apps, automatizaciones y landings a medida. Escríbenos para cotizar.",
  },
  {
    question: "¿Dónde está el estudio principal?",
    answer: "Visita https://servicioscreativos.online para conocer el estudio.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f1e6] text-[#142815]">
      <Header />
      <main>
        <section className="hero-section">
          <div className="mx-auto grid max-w-[1500px] gap-10 px-5 pb-10 pt-10 md:px-8 lg:min-h-[calc(100vh-150px)] lg:grid-cols-[0.98fr_1.02fr] lg:items-center lg:pb-12 lg:pt-10">
            <div className="hero-copy">
              <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#66705e]">
                <span className="h-px w-10 bg-[#879071]" />
                Galería · Arte digital
              </p>
              <h1 className="font-serif text-[clamp(3.1rem,6.5vw,5.9rem)] leading-[0.94] text-[#123018]">
                Arte digital para <em className="font-serif italic">descargar.</em>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-[#283329] md:text-lg">
                Piezas originales en alta resolución, listas para imprimir o usar como wallpaper. Compra segura
                con Stripe — sin carrito, sin cuenta, descarga inmediata.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#payment-options" className="studio-button studio-button--solid">
                  <span>Ver la galería</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link href={mainSiteUrl} className="studio-button studio-button--outline">
                  <span>Visitar el estudio</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.16em] text-[#66705e]">
                <span className="microline">JPG 300 DPI</span>
                <span className="microline">Descarga inmediata</span>
                <span className="microline">Pagos seguros con Stripe</span>
              </div>
            </div>

            <HeroArtwork />
          </div>
        </section>

        <section className="border-y border-[#c9c0ad] bg-[#f1eadc]">
          <div className="mx-auto grid max-w-[1500px] gap-0 md:grid-cols-3">
            {trustPoints.map((point) => (
              <article key={point.title} className="trust-panel">
                <point.icon className="size-5 text-[#294b2f]" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-semibold text-[#142815]">{point.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#3f463d]">{point.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="payment-options" className="section-shell scroll-mt-28">
          <div className="section-heading">
            <p className="section-kicker">Galería · Arte digital</p>
            <h2>
              Piezas digitales <em>listas para descargar.</em>
            </h2>
            <p>
              Cada pieza se entrega como archivo JPG en alta resolución (300 DPI), lista para imprimir o usar
              digitalmente. Compra segura con Stripe — sin carrito, sin cuenta.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {artProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section id="how-it-works" className="how-section scroll-mt-28">
          <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-14 md:px-8 lg:grid-cols-[0.42fr_1fr] lg:items-start">
            <div>
              <p className="section-kicker">Proceso simple</p>
              <h2 className="font-serif text-5xl leading-none text-[#142815] md:text-6xl">
                Cómo <em className="italic">funciona.</em>
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-4">
              {steps.map((step, index) => (
                <article key={step} className="step-card">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="custom-payment" className="section-shell scroll-mt-28">
          <div className="custom-payment">
            <div className="max-w-3xl">
              <p className="section-kicker">Monto a medida</p>
              <h2 className="font-serif text-4xl leading-tight text-[#142815] md:text-6xl">
                ¿Necesitas un pago personalizado?
              </h2>
              <p className="mt-5 text-base leading-7 text-[#3f463d] md:text-lg">
                Si tu proyecto tiene un monto personalizado — para una app, automatización, agente de IA, landing page,
                arte digital o entrega creativa — puedo crear un link privado de Stripe Checkout por el importe exacto.
              </p>
            </div>
            <a href={customPaymentHref} className="studio-button studio-button--solid shrink-0">
              <span>Solicitar link Stripe personalizado</span>
              <Mail className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="faq-grid">
            <div>
              <p className="section-kicker">Preguntas frecuentes</p>
              <h2 className="font-serif text-4xl leading-tight text-[#142815] md:text-5xl">
                Respuestas para pagar con calma.
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="faq-item">
                  <summary>
                    <span>{faq.question}</span>
                    <Check className="size-4" aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__mist" />
      <div className="hero-art__print hero-art__print--back" />
      <div className="hero-art__print hero-art__print--front" />
      <div className="hero-art__slab" />
      <div className="hero-art__sphere" />
      <div className="hero-art__ring" />
      <div className="hero-art__tower" />
      <div className="hero-art__cube" />
      <div className="hero-art__leaf" />
    </div>
  )
}
