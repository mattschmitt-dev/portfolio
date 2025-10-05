import {
	backend,
	hoobank,
	podRequest,
	artGallery,
	rockPaperScissors,
	urlShorteningApi,
	endavaMarketplace,
	multiStepForm,
	socialMediaDashboard,
	creator,
	css,
	docker,
	figma,
	git,
	html,
	javascript,
	mobile,
	mongodb,
	nodejs,
	reactjs,
	redux,
	cloudnonic,
	vrband,
	teleperformance,
	endava,
	tailwind,
	blancLabs,
	threejs,
	typescript,
	web,
} from "../assets"

export const navLinks = [
	{
		id: "about",
		title: "About",
	},
	{
		id: "experience",
		title: "Experience",
	},
	{
		id: "projects",
		title: "Projects",
	},
	{
		id: "contact",
		title: "Contact",
	},
]

const services = [
	{
		title: "Backend Developer",
		icon: mobile,
	},
	{
		title: "AI/ML Developer",
		icon: backend,
	},
	{
		title: "Blockchain Engineer",
		icon: backend,
	}
]

const technologies = [
	{
		name: "HTML 5",
		icon: html,
	},
	{
		name: "CSS 3",
		icon: css,
	},
	{
		name: "JavaScript",
		icon: javascript,
	},
	{
		name: "TypeScript",
		icon: typescript,
	},
	{
		name: "React JS",
		icon: reactjs,
	},
	{
		name: "Redux Toolkit",
		icon: redux,
	},
	{
		name: "Tailwind CSS",
		icon: tailwind,
	},
	{
		name: "Node JS",
		icon: nodejs,
	},
	{
		name: "MongoDB",
		icon: mongodb,
	},
	{
		name: "Three JS",
		icon: threejs,
	},
	{
		name: "git",
		icon: git,
	},
	{
		name: "figma",
		icon: figma,
	},
	{
		name: "docker",
		icon: docker,
	},
]

const experiences = [
	{
		title: "Senior Backend & AI Systems Engineer",
		company_name: "NeuralStacks",
		icon: cloudnonic,
		iconBg: "#383E56",
		date: "April 2023 - Present",
		points: [" Designed scalable backend systems using FastAPI, LangChain, and LLMs for AI-driven customer support platforms.", " Led the integration of retrieval-augmented generation (RAG) pipelines using VectorDBs and OpenAI APIs, reducing customer inquiry response times by 60%", "Architected asyncchronous microservice3s with Python and REdis Queue improving job throughput by 3x", "Established MLOps workflows using MLflow, Docker, and Kubenetes for smooth model deployment", "Mentored junior engineers and implemented CI/CD workflos using GitHub Actions and Terraform"],
	},
	{
		title: "Lead Backend Developer",
		company_name: "Cloudnova",
		icon: vrband,
		iconBg: "#383E56",
		date: "January 2022 - March 2023",
		points: [
			"Developed and maintained RESTful and GraphQL APIs with Node.js and Express, supporting millions of monthly active users",
			" Orchestrated backend integration with AI components for fraud detection and anomaly tracking using TensorFlow Serving",
			"Spearheaded infrastructure migration to AWS ECS + RDS, improving deployment reliability and reducing costs by 25%.",
	    	"Established monitoring and alerting pipelines using Prometheus, Grafana, and ELK Stack",
			"Implemented secure authentication/authorization using OAuth2, JWT, and AWS Cognito"],
	},
	{
		title: "Backend Engineer / ML Integrator",
		company_name: "CortexAI",
		icon: endava,
		iconBg: "#383E56",
		date: "June 2019 - Dec 2021",
		points: [
			"Built high-performance APIs using Python (Flask/FastAPI) for AI-powered analytics platforms",
			"Integrated spaCy, Transformers, and custom classification models for document tagging and entity extraction",
			"Automated data ingestion pipelines using Apache Airflow and managed datasets in PostgreSQL and MongoDB",
			"Deployed containerized applications on GCP Cloud Run and Kubernetes, improving delivery agility",
			"Worked closely with data scientists to productionize models and monitor inference performance"
		],
	},
	{
		title: "Software Engineer (Backend Focus)",
		company_name: "Innovatech Solutions",
		icon: blancLabs,
		iconBg: "#E6DEDD",
		date: "Februry 2017 - May 2019",
		points: [
			"Developed backend services in Node.js and Python, including billing, notifications, and analytics modules",
			"Built real-time event streaming services using Kafka and Socket.IO improving UX for financial dashboards",
			"Implemented secure REST APIs with strict audit logging and RBAC for enterprise clients",
			"Worked with DevOps to containerize legacy services and deploy via Docker Compose and Ansible",
			"Improved database query performance by 40% through optimized indexing and schema redesign"
		],
	},
	{
		title: "Junior Backend Developer",
		company_name: "ByteForge",
		icon: teleperformance,
		iconBg: "#383E56",
		date: "April 2015 - January 2017",
		points: [
			"Supported the development of backend logic in PHP, Python, and basic Node.js scripts",
			"Assisted in writing and maintaining API endpoints and improving data operations using MySQL and Redis",
			"Contributed to early-stage AI experiments using scikit-learn, performing basic classification and clustering",
			"Helped automate deployment processes using Bash and Jenkins, gaining early DevOps exposure",
			"Collaborated with senior engineers to develop RESTful web services and integrate them with frontend apps",
		],
	},
]

const testimonials = [
	{
		testimonial:
			"I thought it was impossible to make a website as beautiful as our product, but Matt proved me wrong.",
		name: "Sara Lee",
		designation: "CFO",
		company: "Acme Co",
		image: "https://randomuser.me/api/portraits/women/4.jpg",
	},
	{
		testimonial:
			"I've never met a web developer who truly cares about their clients' success like Matt does.",
		name: "Chris Brown",
		designation: "COO",
		company: "DEF Corp",
		image: "https://randomuser.me/api/portraits/men/5.jpg",
	},
	{
		testimonial:
			"After Matt optimized our website, our traffic increased by 50%. We can't thank them enough!",
		name: "Lisa Wang",
		designation: "CTO",
		company: "456 Enterprises",
		image: "https://randomuser.me/api/portraits/women/6.jpg",
	},
]

const projects = [
	{
		name: "HooBank",
		description:
			"Online banking hub for secure, easy financial management. Join us now!",
		tags: [
			{
				name: "react",
				color: "blue-text-gradient",
			},
			{
				name: "mongodb",
				color: "green-text-gradient",
			},
			{
				name: "tailwind",
				color: "blue-text-gradient",
			},
		],
		image: hoobank,
		source_code_link: "https://github.com/",
		deploy_link: "https://juanes-bank-modern.vercel.app/",
	},
	{
		name: "Pod Request Access",
		description:
			"Unlock your podcast potential with our easy sign-up landing page. Get started today!",
		tags: [
			{
				name: "next",
				color: "green-text-gradient",
			},
			{
				name: "mongodb",
				color: "blue-text-gradient",
			},
		],
		image: podRequest,
		source_code_link:
			"https://github.com/",
		deploy_link: "https://fem-pod-request-access.netlify.app/",
	},
	{
		name: "Art Gallery",
		description:
			"Discover art's beauty at our exclusive gallery event. RSVP now!",
		tags: [
			{
				name: "wordpress",
				color: "green-text-gradient",
			},
			{
				name: "tailwind",
				color: "blue-text-gradient",
			},
		],
		image: artGallery,
		source_code_link:
			"https://github.com/",
		deploy_link: "https://fem-art-gallery-website.netlify.app/",
	},
	// {
	// 	name: "Rock Paper Scissors",
	// 	description:
	// 		"Ready for a classic game? Play Rock, Paper, Scissors online now!",
	// 	tags: [
	// 		{
	// 			name: "vue",
	// 			color: "green-text-gradient",
	// 		},
	// 		{
	// 			name: "tailwind",
	// 			color: "blue-text-gradient",
	// 		},
	// 	],
	// 	image: rockPaperScissors,
	// 	source_code_link:
	// 		"https://github.com/Juanescacha/Frontend-Mentor/tree/main/Rock%20Paper%20Scissors%20Game",
	// 	deploy_link: "https://fem-rock-paper-scissors-game.netlify.app/",
	// },
	// {
	// 	name: "Url Shortening Api",
	// 	description:
	// 		"Shorten your links and track how many times they've been clicked.",
	// 	tags: [
	// 		{
	// 			name: "vue",
	// 			color: "green-text-gradient",
	// 		},
	// 		{
	// 			name: "tailwind",
	// 			color: "blue-text-gradient",
	// 		},
	// 	],
	// 	image: urlShorteningApi,
	// 	source_code_link:
	// 		"https://github.com/Juanescacha/Frontend-Mentor/tree/main/Url%20Shortening%20Api%20Landing%20Page",
	// 	deploy_link: "https://fem-url-shortening-api-landing-page.netlify.app/",
	// },
	// {
	// 	name: "Multi Step Form",
	// 	description:
	// 		"A bill payment multi-step form with validation and progress bar.",
	// 	tags: [
	// 		{
	// 			name: "vue",
	// 			color: "green-text-gradient",
	// 		},
	// 		{
	// 			name: "sass",
	// 			color: "pink-text-gradient",
	// 		},
	// 		{
	// 			name: "pinia",
	// 			color: "orange-text-gradient",
	// 		},
	// 		{
	// 			name: "bem",
	// 			color: "blue-text-gradient",
	// 		},
	// 	],
	// 	image: multiStepForm,
	// 	source_code_link:
	// 		"https://github.com/Juanescacha/Frontend-Mentor/tree/main/Multi%20Step%20Form",
	// 	deploy_link: "https://fem-multistep-form-juanes.netlify.app/",
	// },
	// {
	// 	name: "Social Media Dashboard",
	// 	description:
	// 		"A dashboard to track your social media stats and performance.",
	// 	tags: [
	// 		{
	// 			name: "vue",
	// 			color: "green-text-gradient",
	// 		},
	// 		{
	// 			name: "sass",
	// 			color: "pink-text-gradient",
	// 		},
	// 		{
	// 			name: "bem",
	// 			color: "blue-text-gradient",
	// 		},
	// 	],
	// 	image: socialMediaDashboard,
	// 	source_code_link:
	// 		"https://github.com/Juanescacha/Frontend-Mentor/tree/main/Social%20Media%20Dashboard%20with%20Theme%20Switcher",
	// 	deploy_link: "https://fem-socialmedia-dashboard.netlify.app/",
	// },
	// {
	// 	name: "Endava Marketplace",
	// 	description: "Endavan's internal marketplace to share and trade items.",
	// 	tags: [
	// 		{
	// 			name: "vue",
	// 			color: "green-text-gradient",
	// 		},
	// 		{
	// 			name: "tailwind",
	// 			color: "blue-text-gradient",
	// 		},
	// 		{
	// 			name: "Spring",
	// 			color: "green-text-gradient",
	// 		},
	// 		{
	// 			name: "postgreSQL",
	// 			color: "blue-text-gradient",
	// 		},
	// 	],
	// 	image: endavaMarketplace,
	// 	source_code_link: "https://github.com/Juanescacha/endava-marketplace",
	// 	deploy_link: "https://endava-marketplace.vercel.app/",
	// },
]

export { services, technologies, experiences, testimonials, projects }
