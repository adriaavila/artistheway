import Link from "next/link"
import { ArrowUpRight, Check, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { paymentProducts } from "@/lib/products"

const mainSiteUrl = "https://servicioscreativos.online"
const customPaymentHref =
  "mailto:hola@creativv.studio?subject=Solicitud%20de%20link%20Stripe%20personalizado&body=Hola%20Servicios%20Creativos%2C%20quiero%20solicitar%20un%20link%20Stripe%20personalizado%20para%20mi%20proyecto."

const trustPoints = [
  {
    title: "Parte de Servicios Creativos",
    text: "Artistheway funciona como la experiencia de pagos para proyectos digitales y creativos del estudio.",
    icon: Sparkles,
  },
  {
    title: "Pagos seguros con Stripe",
    text: "Cada opción lleva directo a Stripe Checkout o a un link de pago privado, sin carrito ni pasos innecesarios.",
    icon: ShieldCheck,
  },
  {
    title: "Entrega digital",
    text: "Arte digital, apps, automatizaciones, sistemas de IA, landing pages y entregas creativas se coordinan por canales acordados.",
    icon: LockKeyhole,
  },
]

const steps = [
  "Elige tu opción de pago",
  "Paga de forma segura con Stripe",
  "Envía los detalles o referencias de tu proyecto",
  "Recibe tu arte digital, app, automatización o entrega de proyecto",
]

const faqs = [
  {
    question: "¿Esto forma parte de Servicios Creativos?",
    answer:
      "Sí. Artistheway es la experiencia de pagos de proyecto y arte digital conectada a Servicios Creativos.",
  },
  {
    question: "¿Esto es solo para arte digital?",
    answer:
      "No. También puedes usar esta página para pagar apps, automatizaciones, sistemas de IA, landing pages y trabajo creativo personalizado.",
  },
  {
    question: "¿Es un producto físico?",
    answer:
      "No. Todo el trabajo se entrega digitalmente por email, link privado, workspace de proyecto o el canal de entrega acordado.",
  },
  {
    question: "¿Puedo usar esto para pagar un proyecto freelance?",
    answer:
      "Sí. Esta página está diseñada para pagos simples de proyectos de Servicios Creativos a través de Stripe Checkout.",
  },
  {
    question: "¿Por qué hay un producto de $1?",
    answer: "Es solamente para probar el flujo de pago de Stripe.",
  },
  {
    question: "¿Dónde está la web principal de Servicios Creativos?",
    answer: "Puedes visitarla en https://servicioscreativos.online.",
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
                Parte de Servicios Creativos
              </p>
              <h1 className="font-serif text-[clamp(3.1rem,6.5vw,5.9rem)] leading-[0.94] text-[#123018]">
                Una forma hermosa de pagar tu <em className="font-serif italic">proyecto.</em>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-[#283329] md:text-lg">
                Paga de forma segura arte digital, apps, automatizaciones, sistemas de IA, landing pages y trabajo
                creativo de Servicios Creativos mediante una experiencia limpia y simple con Stripe Checkout.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#payment-options" className="studio-button studio-button--solid">
                  <span>Ver opciones de pago</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link href={mainSiteUrl} className="studio-button studio-button--outline">
                  <span>Visitar página principal</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.16em] text-[#66705e]">
                <span className="microline">Pagos seguros con Stripe</span>
                <span className="microline">Arte digital, apps y automatizaciones</span>
                <span className="microline">art.servicioscreativos.online</span>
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
            <p className="section-kicker">Stripe Checkout directo</p>
            <h2>
              Opciones de pago <em>curadas.</em>
            </h2>
            <p>
              Cada tarjeta abre su propio link de Stripe. Sin carrito, sin perfiles de artista y sin lenguaje de
              tienda física: solo pagos de proyecto claros para Servicios Creativos.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-5">
            {paymentProducts.map((product) => (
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
