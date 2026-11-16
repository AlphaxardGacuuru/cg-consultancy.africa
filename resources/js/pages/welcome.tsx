import { Link } from "@/components/ui/link"
import { Head } from "@/lib/spa"
import { useApp } from "@/contexts/AppContext"
import { toUrl } from "@/lib/utils"
import { login, register } from "@/routes"
import type { FormEvent } from "react"
import {
	ArrowRight,
	Award,
	BadgeCheck,
	BookOpen,
	BriefcaseBusiness,
	Building2,
	CheckCircle2,
	ChevronDown,
	ClipboardCheck,
	Compass,
	FileCheck2,
	Handshake,
	Laptop,
	Mail,
	MapPin,
	Phone,
	ShieldCheck,
	Target,
	TrendingUp,
	Users,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

const EMAIL = "ciku@cg-consultancy.africa"
const PHONE = "+254 721 398 153"
const WHATSAPP_URL =
	"https://wa.me/254721398153?text=Hello%20CG%20Consultancy%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20training%20and%20procurement%20services."

type IconCard = {
	title: string
	description: string
	icon: LucideIcon
}

type TrainingPackage = {
	number: string
	name: string
	audience: string
	price: string
	duration: string
	topics: string[]
}

const services: IconCard[] = [
	{
		title: "NGO procurement advisory",
		description:
			"Build understanding of procurement processes, donor-funded principles, policies, controls and organisational good practice.",
		icon: Building2,
	},
	{
		title: "Practical professional development",
		description:
			"Workplace-focused learning for new and developing procurement practitioners, from process execution to reliable record keeping.",
		icon: Award,
	},
	{
		title: "Procurement documentation",
		description:
			"Learn how requisitions, RFQs, RFPs, ITBs, specifications, evaluation records, purchase orders and procurement files work together.",
		icon: FileCheck2,
	},
	{
		title: "Sourcing and supplier management",
		description:
			"Strengthen sourcing, supplier engagement, evaluation, contract administration and supplier performance practices.",
		icon: Handshake,
	},
	{
		title: "Supplier and business readiness",
		description:
			"Help businesses understand procurement opportunities, supplier requirements and how to prepare their own submissions.",
		icon: BriefcaseBusiness,
	},
	{
		title: "Compliance, ethics and reporting",
		description:
			"Build awareness of transparency, accountability, internal controls, audit trails, procurement risks and reporting.",
		icon: ShieldCheck,
	},
]

const benefits: IconCard[] = [
	{
		title: "Practitioner-led",
		description: "Learn from more than 16 years of procurement experience.",
		icon: Award,
	},
	{
		title: "Practical and relevant",
		description: "Connect procurement principles to realistic work scenarios.",
		icon: ClipboardCheck,
	},
	{
		title: "Flexible learning",
		description:
			"Choose online or in-person sessions shaped around your needs.",
		icon: Laptop,
	},
	{
		title: "Support beyond training",
		description: "Get clear next steps and follow-up support for your context.",
		icon: Handshake,
	},
]

const audiences = [
	"NGOs, development organisations and community-based organisations",
	"Startups, SMEs and established businesses",
	"Women-owned and youth-owned enterprises",
	"Procurement teams and operations staff",
	"New practitioners, graduates and career changers",
	"Suppliers building confidence in NGO procurement",
]

const packages: TrainingPackage[] = [
	{
		number: "01",
		name: "Tender Ready — Foundation",
		audience: "Startups and businesses new to tendering",
		price: "KES 10,000",
		duration: "2 hours · per participant",
		topics: [
			"Introduction to public and private procurement",
			"Where to find tender opportunities",
			"Tender terminology and supplier registration",
			"Tender eligibility and a basic document checklist",
		],
	},
	{
		number: "02",
		name: "Bid Smart — Practical Training",
		audience: "Businesses ready to start submitting bids",
		price: "KES 20,000",
		duration: "Half day · per participant",
		topics: [
			"Everything in Tender Ready — Foundation",
			"Reading tender documents and identifying mandatory requirements",
			"Technical proposal requirements and financial proposal principles",
			"Completing tender forms and understanding evaluation criteria",
			"Sample-tender exercises and common disqualification mistakes",
		],
	},
	{
		number: "03",
		name: "Procurement Champion — Advanced",
		audience: "Businesses seeking deeper procurement knowledge",
		price: "KES 35,000",
		duration: "Full day · per participant",
		topics: [
			"Everything in Bid Smart — Practical Training",
			"Technical proposal development and costing principles",
			"Specifications, terms of reference, clarifications and addenda",
			"Submission procedures, deadlines and bid evaluation",
			"Contract award, post-award processes, complaints and tender simulation",
		],
	},
	{
		number: "04",
		name: "Corporate Procurement Capacity Building",
		audience: "Companies, NGOs and other organisations",
		price: "Customised",
		duration: "Institutional training",
		topics: [
			"Procurement awareness and training for new procurement staff",
			"Policies, procedures and procurement planning fundamentals",
			"Supplier and vendor management",
			"Tender evaluation awareness",
			"Ethical procurement and accountability",
		],
	},
	{
		number: "05",
		name: "Understanding NGO Procurement",
		audience: "Businesses, NGO staff, new suppliers and beginners",
		price: "KES 150,000",
		duration: "2 hours · per participant",
		topics: [
			"How NGO procurement differs from public procurement",
			"Donor-funded procurement and procurement principles",
			"Thresholds, approval processes and procurement policies",
			"An introduction to supplier sourcing",
		],
	},
	{
		number: "06",
		name: "NGO Procurement Documentation",
		audience: "Procurement assistants, officers and NGO administrators",
		price: "KES 10,000",
		duration: "2 hours · per participant",
		topics: [
			"Purchase requisitions, RFQs, RFPs, ITBs and specifications",
			"Bid opening records and evaluation reports",
			"Purchase orders and contract documentation",
			"Procurement filing and audit trails",
		],
	},
	{
		number: "07",
		name: "Sourcing, Evaluation and Supplier Selection",
		audience: "Procurement practitioners and NGO procurement teams",
		price: "KES 7,000",
		duration: "2 hours · per participant",
		topics: [
			"Sourcing strategies and supplier invitations",
			"Preparing RFQs and RFPs; receiving and recording quotations",
			"Evaluation criteria, matrices and technical/financial evaluation",
			"Conflict of interest, confidentiality, recommendations and approvals",
		],
	},
	{
		number: "08",
		name: "NGO Contract and Supplier Management",
		audience: "Procurement officers, project officers and operations teams",
		price: "KES 5,000",
		duration: "2 hours · per participant",
		topics: [
			"Purchase orders versus contracts and contract award",
			"Supplier onboarding and performance monitoring",
			"Delivery, inspection, goods received notes and invoice verification",
			"Variations, extensions, supplier evaluation and procurement close-out",
		],
	},
	{
		number: "09",
		name: "Procurement Clarifications and Queries",
		audience: "Suppliers",
		price: "KES 3,000",
		duration: "15 minutes · call-based",
		topics: [
			"Procurement process questions and payment delays",
			"Contract amendments and delayed delivery",
			"Communication and who to involve",
			"Training certificates and recommendation letters",
		],
	},
]

const contactHref = (subject: string) =>
	`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`

const registrationFieldLabels: Record<string, string> = {
	full_name: "Full name",
	organisation: "Business or organisation",
	email: "Email address",
	telephone: "Telephone number",
	location: "Business location",
	business_type: "Type of business",
	training_package: "Preferred training package",
	training_mode: "Preferred training mode",
	tender_experience: "Previous tendering experience",
	learning_areas: "Preferred learning areas",
	preferred_date: "Preferred training date",
}

function handleRegistrationSubmit(event: FormEvent<HTMLFormElement>): void {
	event.preventDefault()

	const formData = new FormData(event.currentTarget)
	const details: string[] = []

	formData.forEach((value, field) => {
		details.push(`${registrationFieldLabels[field] ?? field}: ${String(value)}`)
	})

	window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
		"Training registration enquiry"
	)}&body=${encodeURIComponent(details.join("\n"))}`
}

const primaryButton =
	"inline-flex items-center justify-center gap-2 rounded-full bg-[#e6a914] px-6 py-3 text-sm font-bold text-[#102b50] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f2bd34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6a914]"

const lightButton =
	"inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

export default function Welcome({
	canRegister = true,
}: {
	canRegister?: boolean
}) {
	const { auth } = useApp()

	return (
		<>
			<Head title="CG Consultancy | Train. Empower. Win." />

			<div className="min-h-screen bg-[#f7f8fa] text-[#122b4d]">
				<header className="relative z-10 border-b border-[#e8ebef] bg-white">
					<div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-4 sm:px-8 lg:px-10">
						<a
							href="#home"
							className="flex items-center gap-3"
							aria-label="CG Consultancy home">
							<span className="flex size-12 items-center justify-center rounded-full bg-[#102b50] text-lg font-black tracking-tight text-white ring-2 ring-[#e6a914] ring-offset-2">
								CG
							</span>
							<span className="leading-tight">
								<span className="block text-lg font-extrabold tracking-tight text-[#102b50] sm:text-xl">
									CG Consultancy
								</span>
								<span className="mt-1 block text-[10px] font-semibold tracking-[0.24em] text-[#53677f] uppercase sm:text-xs">
									Train <span className="px-1 text-[#e6a914]">|</span> Empower{" "}
									<span className="px-1 text-[#e6a914]">|</span> Win
								</span>
							</span>
						</a>

						<nav
							aria-label="Main navigation"
							className="order-3 flex w-full items-center justify-between gap-3 overflow-x-auto text-xs font-semibold text-[#334a66] sm:justify-start sm:gap-6 sm:text-sm lg:order-2 lg:w-auto">
							<a
								className="transition hover:text-[#bd8500]"
								href="#about">
								About
							</a>
							<a
								className="transition hover:text-[#bd8500]"
								href="#services">
								Services
							</a>
							<a
								className="transition hover:text-[#bd8500]"
								href="#training">
								Training
							</a>
							<a
								className="transition hover:text-[#bd8500]"
								href="#approach">
								Our approach
							</a>
							<a
								className="transition hover:text-[#bd8500]"
								href="#contact">
								Contact
							</a>
						</nav>

						<div className="order-2 flex items-center gap-2 lg:order-3">
							{auth ? (
								<Link
									href="/accounts"
									variant="unstyled"
									size="none"
									className="rounded-full border border-[#dce2e9] px-4 py-2 text-sm font-semibold text-[#102b50] transition hover:bg-[#f3f5f7]">
									Open dashboard
								</Link>
							) : (
								<>
									<Link
										href={toUrl(login())}
										variant="unstyled"
										size="none"
										className="hidden rounded-full px-3 py-2 text-sm font-semibold text-[#334a66] transition hover:text-[#102b50] sm:inline-flex">
										Log in
									</Link>
									{canRegister && (
										<Link
											href={toUrl(register())}
											variant="unstyled"
											size="none"
											className="rounded-full border border-[#dce2e9] px-4 py-2 text-sm font-semibold text-[#102b50] transition hover:bg-[#f3f5f7]">
											Create account
										</Link>
									)}
								</>
							)}
						</div>
					</div>
				</header>

				<main>
					<section
						id="home"
						className="relative isolate overflow-hidden bg-[#102b50] text-white">
						<div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
							<div className="absolute -top-32 right-[6%] size-112 rounded-full border border-white/10" />
							<div className="absolute -top-20 right-[9%] size-88 rounded-full border border-[#e6a914]/25" />
							<div className="absolute -right-36 -bottom-48 size-128 rounded-full bg-[#1d426d]/60 blur-3xl" />
							<div className="absolute right-[17%] bottom-0 h-1 w-44 bg-[#e6a914]" />
						</div>

						<div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-10 lg:py-24">
							<div className="max-w-2xl">
								<p className="mb-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#f2bd34] uppercase sm:text-sm">
									<span className="h-px w-8 bg-[#e6a914]" />
									Procurement knowledge. Practical results.
								</p>
								<h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
									Build the skills to{" "}
									<span className="text-[#f2bd34]">win tenders</span> and
									strengthen procurement.
								</h1>
								<p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
									Practical tendering training, NGO procurement advisory and
									capacity building for businesses, organisations and
									procurement professionals.
								</p>
								<div className="mt-8 flex flex-wrap gap-3">
									<a
										className={primaryButton}
										href="#training">
										Explore training
										<ArrowRight className="size-4" />
									</a>
									<a
										className={lightButton}
										href="#contact">
										Talk to us
									</a>
								</div>
								<div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/75">
									<span className="inline-flex items-center gap-2">
										<CheckCircle2 className="size-4 text-[#f2bd34]" />
										Online and in-person
									</span>
									<span className="inline-flex items-center gap-2">
										<CheckCircle2 className="size-4 text-[#f2bd34]" />
										Workplace-focused learning
									</span>
								</div>
							</div>

							<div className="relative mx-auto w-full max-w-lg">
								<div className="absolute -top-5 -left-5 size-20 rounded-full border-10 border-[#e6a914]/20" />
								<div className="relative rounded-4xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-7">
									<div className="flex items-center justify-between border-b border-white/15 pb-5">
										<div>
											<p className="text-xs font-semibold tracking-[0.16em] text-white/55 uppercase">
												Our focus
											</p>
											<p className="mt-1 text-lg font-bold">
												From knowledge to opportunity
											</p>
										</div>
										<span className="flex size-12 items-center justify-center rounded-2xl bg-[#e6a914] text-[#102b50]">
											<Target className="size-6" />
										</span>
									</div>
									<div className="grid gap-3 pt-5 sm:grid-cols-2">
										{[
											{
												icon: BookOpen,
												title: "Learn",
												text: "Understand processes and requirements",
											},
											{
												icon: ClipboardCheck,
												title: "Apply",
												text: "Practise with realistic examples",
											},
											{
												icon: ShieldCheck,
												title: "Comply",
												text: "Build transparent, accountable practice",
											},
											{
												icon: TrendingUp,
												title: "Grow",
												text: "Strengthen confidence and readiness",
											},
										].map(({ icon: Icon, title, text }) => (
											<div
												key={title}
												className="rounded-2xl border border-white/10 bg-[#0b2241]/55 p-4">
												<Icon className="size-5 text-[#f2bd34]" />
												<h2 className="mt-3 font-bold">{title}</h2>
												<p className="mt-1 text-sm leading-5 text-white/65">
													{text}
												</p>
											</div>
										))}
									</div>
									<div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#e6a914] px-4 py-3 text-sm font-semibold text-[#102b50]">
										<BadgeCheck className="size-5 shrink-0" />
										Training shaped around real procurement environments
									</div>
								</div>
								<p className="mt-4 text-center text-xs tracking-[0.24em] text-white/55 uppercase">
									Train <span className="px-2 text-[#f2bd34]">|</span> Empower{" "}
									<span className="px-2 text-[#f2bd34]">|</span> Win
								</p>
							</div>
						</div>
					</section>

					<section
						id="about"
						className="mx-auto grid max-w-7xl scroll-mt-8 gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
						<div>
							<p className="text-xs font-bold tracking-[0.18em] text-[#bd8500] uppercase">
								Who we are
							</p>
							<h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-4xl">
								Procurement expertise, made practical.
							</h2>
							<p className="mt-5 leading-7 text-[#52657b]">
								CG Consultancy is a Kenya-based procurement consultancy
								supporting NGOs, development and community organisations,
								businesses and procurement professionals.
							</p>
							<p className="mt-4 leading-7 text-[#52657b]">
								We bridge the gap between procurement knowledge and workplace
								application through advisory engagements, tailored workshops and
								practical professional development—online and in person.
							</p>
							<a
								href="#approach"
								className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#102b50] hover:text-[#bd8500]">
								How we work
								<ArrowRight className="size-4" />
							</a>
						</div>

						<div className="grid gap-4 sm:grid-cols-3">
							{[
								{
									label: "Our mission",
									copy: "Empower organisations, businesses and procurement professionals with practical knowledge and capacity development.",
									icon: Target,
								},
								{
									label: "Our vision",
									copy: "Be a trusted consultancy in Kenya and the wider region, strengthening NGO procurement practice.",
									icon: TrendingUp,
								},
								{
									label: "Our purpose",
									copy: "Bridge procurement knowledge and practical application so people can perform with confidence.",
									icon: Compass,
								},
							].map(({ label, copy, icon: Icon }) => (
								<article
									key={label}
									className="rounded-2xl border border-[#e3e8ee] bg-white p-5 shadow-sm">
									<span className="flex size-11 items-center justify-center rounded-xl bg-[#fff4d6] text-[#a87300]">
										<Icon className="size-5" />
									</span>
									<h3 className="mt-5 font-bold text-[#102b50]">{label}</h3>
									<p className="mt-2 text-sm leading-6 text-[#62748a]">
										{copy}
									</p>
								</article>
							))}
						</div>
					</section>

					<section className="bg-white py-16 sm:py-20">
						<div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
							<div className="mx-auto max-w-2xl text-center">
								<p className="text-xs font-bold tracking-[0.18em] text-[#bd8500] uppercase">
									Why CG Consultancy?
								</p>
								<h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-4xl">
									Practical support that meets you where you are.
								</h2>
							</div>
							<div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
								{benefits.map(({ title, description, icon: Icon }) => (
									<article
										key={title}
										className="rounded-2xl border border-[#e7ebf0] bg-[#fbfcfd] p-5">
										<Icon className="size-6 text-[#bd8500]" />
										<h3 className="mt-4 font-bold text-[#102b50]">{title}</h3>
										<p className="mt-2 text-sm leading-6 text-[#62748a]">
											{description}
										</p>
									</article>
								))}
							</div>
						</div>
					</section>

					<section
						id="services"
						className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
						<div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
							<div className="max-w-2xl">
								<p className="text-xs font-bold tracking-[0.18em] text-[#bd8500] uppercase">
									What we do
								</p>
								<h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-4xl">
									Consultancy and capacity building.
								</h2>
							</div>
							<p className="max-w-lg leading-7 text-[#62748a]">
								Focused support to strengthen procurement processes, develop
								confident practitioners and help suppliers understand how to
								participate.
							</p>
						</div>
						<div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{services.map(({ title, description, icon: Icon }) => (
								<article
									key={title}
									className="rounded-2xl border border-[#e3e8ee] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
									<span className="flex size-12 items-center justify-center rounded-2xl bg-[#102b50] text-[#f2bd34]">
										<Icon className="size-6" />
									</span>
									<h3 className="mt-5 text-lg font-bold text-[#102b50]">
										{title}
									</h3>
									<p className="mt-2 text-sm leading-6 text-[#62748a]">
										{description}
									</p>
								</article>
							))}
						</div>
					</section>

					<section
						id="training"
						className="scroll-mt-8 bg-[#eef1f5] py-16 sm:py-20">
						<div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
							<div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
								<div className="max-w-2xl">
									<p className="text-xs font-bold tracking-[0.18em] text-[#bd8500] uppercase">
										Training pathways
									</p>
									<h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-4xl">
										Build your capacity. Grow your opportunities.
									</h2>
									<p className="mt-4 leading-7 text-[#62748a]">
										Choose a focused session or ask us to tailor an
										organisational workshop to your team.
									</p>
								</div>
								<a
									className={primaryButton}
									href="#register">
									Register your interest
									<ArrowRight className="size-4" />
								</a>
							</div>

							<div className="mt-8 grid gap-3 md:grid-cols-3">
								{[
									{
										name: "NGO Procurement Academy",
										detail:
											"Build understanding of NGO and donor-funded procurement.",
										icon: Building2,
									},
									{
										name: "Practical Procurement Professional Development",
										detail:
											"Develop workplace skills through focused, applied learning.",
										icon: BookOpen,
									},
									{
										name: "Supplier & Business Development",
										detail:
											"Learn tender requirements and strengthen supplier readiness.",
										icon: TrendingUp,
									},
								].map(({ name, detail, icon: Icon }) => (
									<article
										key={name}
										className="flex gap-4 rounded-2xl border border-white bg-white p-5 shadow-sm">
										<Icon className="mt-1 size-5 shrink-0 text-[#bd8500]" />
										<div>
											<h3 className="font-bold text-[#102b50]">{name}</h3>
											<p className="mt-1 text-sm leading-6 text-[#62748a]">
												{detail}
											</p>
										</div>
									</article>
								))}
							</div>

							<div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
								{packages.map((trainingPackage) => (
									<article
										key={trainingPackage.number}
										className="flex flex-col rounded-2xl border border-[#dce2e9] bg-white p-6 shadow-sm">
										<div className="flex items-start justify-between gap-4">
											<span className="text-xs font-extrabold tracking-[0.16em] text-[#bd8500]">
												PACKAGE {trainingPackage.number}
											</span>
											<span className="rounded-full bg-[#fff4d6] px-3 py-1 text-xs font-bold text-[#805900]">
												{trainingPackage.duration}
											</span>
										</div>
										<h3 className="mt-4 text-xl leading-snug font-extrabold text-[#102b50]">
											{trainingPackage.name}
										</h3>
										<p className="mt-2 min-h-12 text-sm leading-6 text-[#62748a]">
											{trainingPackage.audience}
										</p>
										<div className="mt-5 flex items-baseline gap-2 border-y border-[#edf0f3] py-4">
											<span className="text-xl font-extrabold text-[#102b50]">
												{trainingPackage.price}
											</span>
											{trainingPackage.price !== "Customised" && (
												<span className="text-xs text-[#718096]">
													per participant
												</span>
											)}
										</div>
										<details className="group mt-4">
											<summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#102b50] marker:hidden">
												What you’ll learn
												<ChevronDown className="size-4 transition group-open:rotate-180" />
											</summary>
											<ul className="mt-3 space-y-2">
												{trainingPackage.topics.map((topic) => (
													<li
														key={topic}
														className="flex gap-2 text-sm leading-5 text-[#62748a]">
														<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#bd8500]" />
														{topic}
													</li>
												))}
											</ul>
										</details>
										<a
											className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#102b50] hover:text-[#bd8500]"
											href={contactHref(`Enquiry: ${trainingPackage.name}`)}>
											Enquire about this package
											<ArrowRight className="size-4" />
										</a>
									</article>
								))}
							</div>
							<p className="mt-6 text-sm leading-6 text-[#62748a]">
								Training is a consultancy and capacity-building service, not a
								college or academic programme. Sessions are designed around
								realistic workplace scenarios. Package details and
								organisational training can be discussed with our team.
							</p>

							<div
								id="register"
								className="mt-12 scroll-mt-8 rounded-3xl bg-[#102b50] p-6 text-white sm:p-9">
								<div className="max-w-2xl">
									<p className="text-xs font-bold tracking-[0.18em] text-[#f2bd34] uppercase">
										Training registration
									</p>
									<h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
										Tell us what you’d like to learn.
									</h3>
									<p className="mt-3 leading-6 text-white/70">
										Share your details and preferred training. Submitting opens
										your email app with the information ready to send; our team
										will follow up with payment and training details.
									</p>
								</div>

								<form
									className="mt-8 grid gap-5 sm:grid-cols-2"
									onSubmit={handleRegistrationSubmit}>
									<div>
										<label
											htmlFor="registration-full-name"
											className="mb-2 block text-sm font-semibold">
											Full name
										</label>
										<input
											id="registration-full-name"
											name="full_name"
											autoComplete="name"
											required
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30"
										/>
									</div>
									<div>
										<label
											htmlFor="registration-organisation"
											className="mb-2 block text-sm font-semibold">
											Business or organisation
										</label>
										<input
											id="registration-organisation"
											name="organisation"
											autoComplete="organization"
											required
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30"
										/>
									</div>
									<div>
										<label
											htmlFor="registration-email"
											className="mb-2 block text-sm font-semibold">
											Email address
										</label>
										<input
											id="registration-email"
											name="email"
											type="email"
											autoComplete="email"
											required
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30"
										/>
									</div>
									<div>
										<label
											htmlFor="registration-telephone"
											className="mb-2 block text-sm font-semibold">
											Telephone number
										</label>
										<input
											id="registration-telephone"
											name="telephone"
											type="tel"
											autoComplete="tel"
											required
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30"
										/>
									</div>
									<div>
										<label
											htmlFor="registration-location"
											className="mb-2 block text-sm font-semibold">
											Business location
										</label>
										<input
											id="registration-location"
											name="location"
											autoComplete="address-level2"
											required
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30"
										/>
									</div>
									<div>
										<label
											htmlFor="registration-business-type"
											className="mb-2 block text-sm font-semibold">
											Type of business
										</label>
										<select
											id="registration-business-type"
											name="business_type"
											required
											defaultValue=""
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30">
											<option
												value=""
												disabled>
												Choose one
											</option>
											<option>Startup or emerging business</option>
											<option>Small or medium-sized business</option>
											<option>Established company</option>
											<option>NGO or community organisation</option>
											<option>Individual / procurement professional</option>
											<option>Other business or organisation</option>
										</select>
									</div>
									<div>
										<label
											htmlFor="registration-package"
											className="mb-2 block text-sm font-semibold">
											Preferred training package
										</label>
										<select
											id="registration-package"
											name="training_package"
											required
											defaultValue=""
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30">
											<option
												value=""
												disabled>
												Choose a package
											</option>
											{packages.map((trainingPackage) => (
												<option key={trainingPackage.number}>
													{trainingPackage.name}
												</option>
											))}
										</select>
									</div>
									<div>
										<label
											htmlFor="registration-mode"
											className="mb-2 block text-sm font-semibold">
											Preferred training mode
										</label>
										<select
											id="registration-mode"
											name="training_mode"
											required
											defaultValue=""
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30">
											<option
												value=""
												disabled>
												Choose a mode
											</option>
											<option>Online</option>
											<option>Physical / in person</option>
										</select>
									</div>
									<div>
										<label
											htmlFor="registration-experience"
											className="mb-2 block text-sm font-semibold">
											Previous tendering experience
										</label>
										<select
											id="registration-experience"
											name="tender_experience"
											required
											defaultValue=""
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30">
											<option
												value=""
												disabled>
												Choose one
											</option>
											<option>New to tendering</option>
											<option>Some experience</option>
											<option>Have submitted tenders before</option>
											<option>Experienced supplier or practitioner</option>
										</select>
									</div>
									<div>
										<label
											htmlFor="registration-date"
											className="mb-2 block text-sm font-semibold">
											Preferred training date
										</label>
										<input
											id="registration-date"
											name="preferred_date"
											type="date"
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30"
										/>
									</div>
									<div className="sm:col-span-2">
										<label
											htmlFor="registration-learning-areas"
											className="mb-2 block text-sm font-semibold">
											What areas would you most like to learn about?
										</label>
										<textarea
											id="registration-learning-areas"
											name="learning_areas"
											rows={3}
											className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#122b4d] outline-none focus:border-[#e6a914] focus:ring-2 focus:ring-[#e6a914]/30"
										/>
									</div>
									<div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
										<p className="max-w-lg text-xs leading-5 text-white/55">
											This front-end form prepares an email enquiry. Automated
											acknowledgements, payment and registration confirmation
											require a connected registration service.
										</p>
										<button
											type="submit"
											className={primaryButton}>
											Prepare registration email
											<ArrowRight className="size-4" />
										</button>
									</div>
								</form>
							</div>
						</div>
					</section>

					<section className="bg-[#102b50] py-14 text-white sm:py-16">
						<div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
							<div className="max-w-2xl">
								<p className="text-xs font-bold tracking-[0.18em] text-[#f2bd34] uppercase">
									Ready to build your procurement skills?
								</p>
								<h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
									Take the next step with confidence.
								</h2>
								<p className="mt-3 leading-7 text-white/70">
									Let’s find a training option or advisory engagement that fits
									your goals.
								</p>
							</div>
							<a
								className={primaryButton}
								href="#contact">
								Get in touch
								<ArrowRight className="size-4" />
							</a>
						</div>
					</section>

					<section
						id="approach"
						className="mx-auto grid max-w-7xl scroll-mt-8 gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-start lg:px-10">
						<div>
							<p className="text-xs font-bold tracking-[0.18em] text-[#bd8500] uppercase">
								How we work
							</p>
							<h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-4xl">
								Tailored to the work you need to do.
							</h2>
							<p className="mt-5 leading-7 text-[#62748a]">
								Engagements may begin with a diagnostic discussion and review of
								your procurement context, followed by practical advisory
								sessions, document-based demonstrations, case exercises,
								recommendations and follow-up support.
							</p>
						</div>
						<div className="rounded-2xl border border-[#e3e8ee] bg-white p-6 sm:p-8">
							<h3 className="text-lg font-extrabold text-[#102b50]">
								Who we work with
							</h3>
							<ul className="mt-5 grid gap-3 sm:grid-cols-2">
								{audiences.map((audience) => (
									<li
										key={audience}
										className="flex gap-3 text-sm leading-6 text-[#52657b]">
										<CheckCircle2 className="mt-1 size-4 shrink-0 text-[#bd8500]" />
										{audience}
									</li>
								))}
							</ul>
							<div className="mt-7 border-t border-[#edf0f3] pt-5">
								<h3 className="text-sm font-bold text-[#102b50]">Our values</h3>
								<div className="mt-3 flex flex-wrap gap-2">
									{[
										"Integrity and accountability",
										"Professionalism",
										"Transparency and fairness",
										"Client-focused service",
										"Continuous learning",
									].map((value) => (
										<span
											key={value}
											className="rounded-full bg-[#f1f3f6] px-3 py-1.5 text-xs font-semibold text-[#52657b]">
											{value}
										</span>
									))}
								</div>
							</div>
						</div>
					</section>

					<section className="bg-white py-16 sm:py-20">
						<div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:px-10">
							<div className="relative">
								<div className="absolute -top-4 -left-4 size-16 rounded-full border-8 border-[#e6a914]/25" />
								<div className="relative rounded-3xl bg-[#102b50] p-8 text-white sm:p-10">
									<span className="flex size-14 items-center justify-center rounded-2xl bg-[#e6a914] text-[#102b50]">
										<Users className="size-7" />
									</span>
									<p className="mt-7 text-4xl font-extrabold tracking-tight">
										16+ years
									</p>
									<p className="mt-2 text-sm leading-6 text-white/70">
										of procurement and supply chain experience across
										Sub-Saharan Africa and the Middle East and North Africa.
									</p>
								</div>
							</div>
							<div>
								<p className="text-xs font-bold tracking-[0.18em] text-[#bd8500] uppercase">
									Lead consultant
								</p>
								<h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-4xl">
									Wanjiku Gacuru
								</h2>
								<p className="mt-2 font-semibold text-[#52657b]">
									Procurement Systems and Compliance Specialist
								</p>
								<p className="mt-5 leading-7 text-[#62748a]">
									Wanjiku is a procurement and supply chain professional with
									experience in international development, education,
									humanitarian and peace-and-security operations, regional
									procurement and complex supply chains. Her work has included
									UNOPS and Education Development Trust, covering end-to-end
									procurement, sourcing, solicitation and evaluation,
									compliance, contracts, supplier management, policy,
									audit-readiness, systems and reporting.
								</p>
								<p className="mt-4 leading-7 text-[#62748a]">
									She holds an MSc in Procurement and Logistics from Jomo
									Kenyatta University of Agriculture and Technology and a
									Bachelor of Business Administration from Kampala International
									University. She brings practitioner experience into advisory,
									organisational capacity building and professional development.
								</p>
							</div>
						</div>
					</section>

					<section
						id="contact"
						className="scroll-mt-8 bg-[#f7f8fa] py-16 sm:py-20">
						<div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:gap-16 lg:px-10">
							<div>
								<p className="text-xs font-bold tracking-[0.18em] text-[#bd8500] uppercase">
									Contact CG Consultancy
								</p>
								<h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-4xl">
									Let’s make procurement knowledge work for you.
								</h2>
								<p className="mt-5 max-w-xl leading-7 text-[#62748a]">
									Tell us whether you’re interested in training, organisational
									capacity building or procurement advisory. We’ll be in touch
									to discuss the right next step.
								</p>
								<div className="mt-7 flex flex-wrap gap-3">
									<a
										className={primaryButton}
										href={contactHref("CG Consultancy enquiry")}>
										<Mail className="size-4" />
										Email us
									</a>
									<a
										className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ccd5df] px-6 py-3 text-sm font-bold text-[#102b50] transition hover:bg-white"
										href={WHATSAPP_URL}
										target="_blank"
										rel="noreferrer">
										<Phone className="size-4" />
										WhatsApp
									</a>
								</div>
							</div>
							<div className="rounded-3xl bg-[#102b50] p-6 text-white sm:p-8">
								<div className="space-y-5">
									<a
										href={`mailto:${EMAIL}`}
										className="flex items-start gap-4 text-white transition hover:text-[#f2bd34]">
										<Mail className="mt-1 size-5 shrink-0 text-[#f2bd34]" />
										<span>
											<span className="block text-xs font-semibold tracking-[0.14em] text-white/55 uppercase">
												Email
											</span>
											<span className="mt-1 block font-semibold break-all">
												{EMAIL}
											</span>
										</span>
									</a>
									<a
										href="tel:+254721398153"
										className="flex items-start gap-4 text-white transition hover:text-[#f2bd34]">
										<Phone className="mt-1 size-5 shrink-0 text-[#f2bd34]" />
										<span>
											<span className="block text-xs font-semibold tracking-[0.14em] text-white/55 uppercase">
												Telephone / WhatsApp
											</span>
											<span className="mt-1 block font-semibold">{PHONE}</span>
										</span>
									</a>
									<div className="flex items-start gap-4 text-white">
										<MapPin className="mt-1 size-5 shrink-0 text-[#f2bd34]" />
										<span>
											<span className="block text-xs font-semibold tracking-[0.14em] text-white/55 uppercase">
												Based in
											</span>
											<span className="mt-1 block font-semibold">
												Nairobi, Kenya
											</span>
											<span className="mt-1 block text-sm text-white/65">
												Online services available nationwide
											</span>
										</span>
									</div>
								</div>
								<div className="mt-7 border-t border-white/15 pt-5 text-sm leading-6 text-white/65">
									We aim to make procurement knowledge practical, accessible and
									relevant—helping clients strengthen processes and apply good
									practice with confidence.
								</div>
							</div>
						</div>
					</section>
				</main>

				<footer className="bg-[#0b2241] text-white">
					<div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
						<div className="flex items-center gap-3">
							<span className="flex size-10 items-center justify-center rounded-full border border-[#e6a914] text-sm font-black">
								CG
							</span>
							<div>
								<p className="font-bold">CG Consultancy</p>
								<p className="text-xs tracking-[0.16em] text-white/55 uppercase">
									Train. Empower. Win.
								</p>
							</div>
						</div>
						<p className="text-sm text-white/55">
							Procurement consultancy · NGO advisory · Capacity building
						</p>
						<a
							href="#home"
							className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-[#f2bd34]">
							Back to top
							<ArrowRight className="size-4 -rotate-90" />
						</a>
					</div>
				</footer>
			</div>
		</>
	)
}
