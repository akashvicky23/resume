const { useEffect, useMemo, useState } = React;

const API_BASE = "http://127.0.0.1:5000/api";

const TEMPLATE_CONFIG = {
    resumeUrl: "file:///C:/Users/Akash.Ravi/Downloads/Akash%20R%20(1).pdf",
    services: [
        {
            title: "Backend Development",
            description: "Build maintainable API services with Flask and Django.",
        },
        {
            title: "Frontend Integration",
            description: "Integrate React UI with robust API workflows and validation.",
        },
        {
            title: "Technical Training",
            description: "Deliver job-focused Python and web development mentoring.",
        },
    ],
};

const fallback = {
    profile: {
        name: "Akash R",
        headline: "Software Engineer | Python, Flask, Django, React",
        summary:
            "Software Engineer focused on scalable Python systems, API development, and performance-first delivery.",
        email: "akashvicky23@gmail.com",
        phone: "+91 7448449874",
        location: "Chennai, India",
        github: "https://github.com/akashvicky23",
        linkedin: "https://www.linkedin.com/in/akash-ravi/",
        education: [
            {
                institution: "Sri Venkateswara College of Engineering and Technology",
                degree: "MCA - Master of Computer Applications",
                period: "Nov 2021 - Nov 2023",
                location: "Thiruvallur",
            },
        ],
        experiences: [],
    },
    skills: [],
    projects: [],
    highlights: [],
    stats: {
        students_trained: 200,
        projects_completed: 7,
        internship_years: 2,
        client_satisfaction: "95%",
    },
};

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed: ${url}`);
    }
    return response.json();
}

function App() {
    const [data, setData] = useState(fallback);
    const [typedHeadline, setTypedHeadline] = useState("");
    const [showTopButton, setShowTopButton] = useState(false);
    const [apiState, setApiState] = useState({
        profile: false,
        skills: false,
        projects: false,
        highlights: false,
        stats: false,
    });

    useEffect(() => {
        let cancelled = false;

        async function loadData() {
            const calls = [
                fetchJson(`${API_BASE}/profile`),
                fetchJson(`${API_BASE}/skills`),
                fetchJson(`${API_BASE}/projects`),
                fetchJson(`${API_BASE}/highlights`),
                fetchJson(`${API_BASE}/stats`),
            ];

            const result = await Promise.allSettled(calls);
            if (cancelled) {
                return;
            }

            setApiState({
                profile: result[0].status === "fulfilled",
                skills: result[1].status === "fulfilled",
                projects: result[2].status === "fulfilled",
                highlights: result[3].status === "fulfilled",
                stats: result[4].status === "fulfilled",
            });

            setData({
                profile: result[0].status === "fulfilled" ? result[0].value : fallback.profile,
                skills: result[1].status === "fulfilled" ? result[1].value.items || [] : [],
                projects: result[2].status === "fulfilled" ? result[2].value.items || [] : [],
                highlights: result[3].status === "fulfilled" ? result[3].value.items || [] : [],
                stats: result[4].status === "fulfilled" ? result[4].value : fallback.stats,
            });
        }

        loadData();
        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        const fullText = data.profile.headline || "";
        setTypedHeadline("");
        let index = 0;
        const timer = window.setInterval(() => {
            index += 1;
            setTypedHeadline(fullText.slice(0, index));
            if (index >= fullText.length) {
                window.clearInterval(timer);
            }
        }, 20);

        return () => window.clearInterval(timer);
    }, [data.profile.headline]);

    useEffect(() => {
        function handleScroll() {
            setShowTopButton(window.scrollY > 280);
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const cards = document.querySelectorAll(".interactive-card");
        const cleanups = [];

        cards.forEach((card) => {
            const moveHandler = (event) => {
                const rect = card.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                card.style.setProperty("--mx", `${x}px`);
                card.style.setProperty("--my", `${y}px`);
            };

            const leaveHandler = () => {
                card.style.setProperty("--mx", "50%");
                card.style.setProperty("--my", "50%");
            };

            card.addEventListener("mousemove", moveHandler);
            card.addEventListener("mouseleave", leaveHandler);
            cleanups.push(() => {
                card.removeEventListener("mousemove", moveHandler);
                card.removeEventListener("mouseleave", leaveHandler);
            });
        });

        return () => {
            cleanups.forEach((fn) => fn());
        };
    }, [
        data.projects.length,
        data.highlights.length,
        (data.profile.experiences || []).length,
        (data.profile.education || []).length,
    ]);

    const onlineApis = useMemo(() => Object.values(apiState).filter(Boolean).length, [apiState]);
    const topSkills = useMemo(
        () => [...data.skills].sort((a, b) => b.level - a.level).slice(0, 8),
        [data.skills]
    );

    function copyEmail() {
        navigator.clipboard.writeText(data.profile.email || "").then(() => {
            window.alert("Email copied");
        });
    }

    return (
        <>
            <div className="bg-orb bg-orb-one"></div>
            <div className="bg-orb bg-orb-two"></div>

            <header className="top-nav">
                <div className="container nav-inner">
                    <a className="brand" href="#home">{data.profile.name}</a>
                    <nav className="nav-links">
                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                        <a href="#skills">Skills</a>
                        <a href="#projects">Projects</a>
                        <a href="#contact">Contact</a>
                    </nav>
                </div>
            </header>

            <main className="container">
                <section id="home" className="portfolio-hero">
                    <div className="hero-left">
                        <p className="eyebrow">Hello, I am</p>
                        <h1>{data.profile.name}</h1>
                        <p className="typing-line">{typedHeadline}</p>
                        <p className="hero-summary">{data.profile.summary}</p>
                        <div className="cta-row">
                            <a className="btn btn-secondary" href="#projects">View Projects</a>
                            <a className="btn" href={TEMPLATE_CONFIG.resumeUrl} target="_blank" rel="noopener">Resume PDF</a>
                            <button className="btn" type="button" onClick={copyEmail}>Copy Email</button>
                        </div>
                    </div>
                    <div className="hero-right">
                        <div className="profile-panel">
                            <div className="avatar avatar-lg glow-ring">AR</div>
                            <p><strong>{data.profile.location}</strong></p>
                            <p className="meta">{data.profile.phone}</p>
                            <p className="meta">Available for internship and full-time opportunities</p>
                            <div className="social-row">
                                <a className="social-chip" href={data.profile.github} target="_blank" rel="noopener">GitHub</a>
                                <a className="social-chip" href={data.profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="about" className="portfolio-section">
                    <div className="section-heading">
                        <p className="eyebrow">About</p>
                        <h2>Why choose this candidate</h2>
                    </div>
                    <div className="about-grid">
                        <article className="card interactive-card">
                            <h3>Career Highlights</h3>
                            <ul className="contact-list highlight-list">
                                {data.highlights.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </article>
                        <article className="card interactive-card">
                            <h3>Performance Metrics</h3>
                            <div className="stats-grid">
                                <div className="stat-item">
                                    <span className="stat-value">{data.stats.students_trained}+</span>
                                    <span className="meta">Students Trained</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-value">{data.stats.projects_completed}+</span>
                                    <span className="meta">Public Repositories</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-value">{data.stats.internship_years}</span>
                                    <span className="meta">Years Experience</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-value">{data.stats.client_satisfaction}</span>
                                    <span className="meta">Delivery Quality</span>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                <section className="portfolio-section">
                    <div className="section-heading">
                        <p className="eyebrow">Services</p>
                        <h2>What I do</h2>
                    </div>
                    <div className="service-grid">
                        {TEMPLATE_CONFIG.services.map((service) => (
                            <article key={service.title} className="card service-card interactive-card">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="skills" className="portfolio-section">
                    <div className="section-heading">
                        <p className="eyebrow">Skills</p>
                        <h2>Tech expertise</h2>
                    </div>
                    <div className="card interactive-card">
                        <div className="skill-stack">
                            {topSkills.map((skill) => (
                                <div key={skill.name} className="skill-row">
                                    <div className="skill-label">
                                        <span>{skill.name}</span>
                                        <span className="meta">{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar">
                                        <div className="skill-fill" style={{ width: `${skill.level}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="portfolio-section">
                    <div className="section-heading">
                        <p className="eyebrow">Experience</p>
                        <h2>Career journey</h2>
                    </div>
                    <div className="card interactive-card">
                        <ul className="timeline">
                            {(data.profile.experiences || []).map((item) => (
                                <li key={`${item.company}-${item.role}`}>
                                    <strong>{item.role} - {item.company}</strong><br />
                                    <span className="meta">{item.period}</span>
                                    <p className="meta">{item.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="portfolio-section">
                    <div className="section-heading">
                        <p className="eyebrow">Education</p>
                        <h2>Academic background</h2>
                    </div>
                    <div className="project-grid">
                        {(data.profile.education || []).map((item) => (
                            <article key={item.institution} className="card interactive-card">
                                <h3>{item.degree}</h3>
                                <p>{item.institution}</p>
                                <p className="meta">{item.period} | {item.location}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="projects" className="portfolio-section">
                    <div className="section-heading">
                        <p className="eyebrow">Portfolio</p>
                        <h2>GitHub project highlights</h2>
                    </div>
                    <div className="project-grid">
                        {data.projects.map((project) => (
                            <article key={project.title} className="project-card card interactive-card">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <p className="meta">Impact: {project.impact}</p>
                                <ul className="pill-list">
                                    {(project.stack || []).map((tech) => (
                                        <li key={tech}>{tech}</li>
                                    ))}
                                </ul>
                                {project.repo_url ? (
                                    <div className="cta-row">
                                        <a className="btn btn-outline" href={project.repo_url} target="_blank" rel="noopener">
                                            View Repository
                                        </a>
                                    </div>
                                ) : null}
                            </article>
                        ))}
                    </div>
                </section>

                <section id="contact" className="portfolio-section">
                    <div className="contact-banner">
                        <div>
                            <p className="eyebrow">Contact</p>
                            <h2>Let us build something impactful</h2>
                            <p className="meta">Email: {data.profile.email}</p>
                            <p className="meta">Phone: {data.profile.phone}</p>
                        </div>
                        <div className="cta-row">
                            <a className="btn btn-primary" href="contacts.html">Send Message</a>
                            <a className="btn" href="hobbies.html">View Profile Extras</a>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <div className="container">
                    <small>Resume template powered by React + Python Flask backend</small>
                </div>
            </footer>

            {showTopButton ? (
                <button type="button" className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                    ↑
                </button>
            ) : null}
        </>
    );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
