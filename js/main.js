const menuToggle = document.querySelector(".menu-toggle")
const siteNav = document.querySelector(".site-nav")

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("open")
        menuToggle.setAttribute("aria-expanded", String(isOpen))
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation")
    })
}

const projectModal = document.querySelector("#project-modal")
const projectTriggers = document.querySelectorAll(".project-trigger")
const projectRows = document.querySelectorAll(".project-row")

const projects = {
"coding-pathways": {
        kicker: "01 / Final year university project",
        title: "Coding Pathways",
        description:
            "Deployed — a collaborative coding platform inspired by the best parts of LeetCode. Users can follow dedicated pathways for AI, data structures and algorithms, game development, and software engineering, while collaborating with other learners in realtime. Built with Node.js, React, MongoDB, and JavaScript.",
        tags: ["Node.js", "React", "MongoDB", "JavaScript"],
        github: "https://github.com/Eesa2323/Collaborative-coding-platform",
        live: "https://collaborative-coding-platform-pi.vercel.app/",
        images: ["codecraft1.png", "codecraft2.png", "codecraft3.png"],
    },
    "transit-optimiser": {
        kicker: "02 / Interactive graph algorithm learning tool",
        title: "Route optimiser",
        description:
            "Developed and deployed an interactive route-planning tool that visualises and compares five graph algorithms (Dijkstra, A*, BFS, Bellman-Ford and Kruskal's MST) using Sheffield's tram network, featuring step-by-step animations, live priority queue and distance table updates, playback controls and performance comparisons. Built with ASP.NET Core C#, Docker and xUnit",
        tags: [
            "ASP.NET Core",
            "C#",
            "Dijkstra",
            "A*",
            "Breadth-First Search",
            "Bellman-Ford",
            "Kruskal's MST",
        ],
        github: "https://github.com/Eesa2323/Transit-Optimiser-Sheffield-Route-Planner",
        live: "https://transit-optimiser-sheffield-route-planner.onrender.com/",
        images: ["routeopt1.png", "routeop2.png", "routeop3.png"],
    },
    gridstock: {
        kicker: "03 / Warehouse inventory &amp; picker routing",
        title: "GridStock",
        description:
            "GridStock is a Java Spring Boot warehouse inventory and picker-routing application. Dijkstra's algorithm computes optimal picking routes over a grid graph. In-memory H2 database, zero-setup demo.",
        tags: ["Java", "Spring Boot", "H2 DB", "Dijkstra's Algorithm"],
        github: "https://github.com/Eesa2323/GridStock_Java_Spring_Inventory_Management",
        images: ["gridstock1.png", "gridstock2.png", "gridstock3.png", "gridstock4.png"],
    },
    lifemaxx: {
        kicker: "04 / Self-improvement social platform",
        title: "Lifemaxx",
        description:
            "A social media platform focused on self-improvement. Users can create their own journeys, discover other people working toward similar goals, and find encouragement from a community moving in the same direction. It allows realtime messaging and interactive communities.",
        tags: ["Social platform", "Journeys", "Community"],
        github: "https://github.com/Eesa2323/lifemaxx_social_app",
        images: ["lifemax1.png", "lifemax2.png", "lifemax3.png"],
    },
    "smart-task-engine": {
        kicker: "05 / Project management application",
        title: "Smart Task & Dependency Engine",
        description:
            "Smart Task & Dependency Engine is a Jira-style project management application for creating projects, managing issues, planning sprints, and tracking progress. It includes boards, backlogs, sprint-specific boards, drag-and-drop planning, issue dependencies, timelines, reports, comments, and project switching. The application uses data structures and algorithms, including directed graphs, cycle detection, topological sorting, queues, stacks, and priority-based scheduling. It is built with ASP.NET Core, C#, React, TypeScript, Entity Framework Core, and Microsoft SQL Server.",
        tags: [
            "ASP.NET Core",
            "C#",
            "React",
            "TypeScript",
            "Entity Framework Core",
            "Microsoft SQL Server",
            "Microservices",
        ],
        github: "https://github.com/Eesa2323/Project_Planner_ASP_NET_CSHARP",
        images: [
            "projectplanner1.png",
            "projectplanner2.png",
            "projectplanner3.png",
            "projectplanner4.png",
        ],
    },
    "calorie-counter-bottom": {
        kicker: "08 / Team project",
        title: "Calorie Counter",
        description:
            "A team-built nutrition app that helps users count calories and keep track of their daily macros. The workflow keeps food logging clear and practical, with a full stack built using HTML, CSS, JavaScript, Node.js, and MongoDB.",
        tags: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
        github: "https://github.com/Eesa2323/calorie_counter",
        images: ["caltrack1.png", "caltrack2.png"],
    },
    "news-outlet": {
        kicker: "07 / Flask blog &amp; news app",
        title: "Ink and Signal",
        description:
            "A full-featured Flask blog/news application with SQLite persistence, user authentication, post management, likes, comments, and notifications.",
        tags: ["Flask", "SQLite", "Python"],
        github: "https://github.com/Eesa2323/ink_signal_news_application_flask",
        images: ["flask1.png", "flask2.png", "flask3.png"],
    },
    ledgerly: {
        kicker: "06 / Expense-sharing app",
        title: "Ledgerly",
        description:
            "A Splitwise-inspired expense-sharing app built with .NET 10 and ASP.NET Core, using SQL Server via Entity Framework Core, JWT + rotating refresh tokens through ASP.NET Core Identity, and handling group/direct expenses, invitations, settlements, budgets, and live currency conversion via the Frankfurter API.",
        tags: [
            ".NET 10",
            "ASP.NET Core",
            "SQL Server",
            "Entity Framework Core",
            "JWT",
            "ASP.NET Core Identity",
        ],
        github: "https://github.com/Eesa2323/Ledgerly_Bill_Spliiter_ASP_NET",
        images: ["legerly1.png", "legerly3.png", "legerly4.png"],
    },
    "api-rate-limiter": {
        kicker: "09 / API traffic management",
        title: "API Rate Limiter and Traffic Management",
        description:
            "This project is an API traffic-management platform built with Java 17, Spring Boot, React, and TypeScript. Its dashboard lets users manage applications and API keys, configure rate-limit policies, view request activity, and test requests in a playground. The limiter supports sliding-window and refillable-bucket algorithms, with policies scoped by key, IP, endpoint, or application. Optional throttling and temporary IP bans help manage bursts and repeated rejections; H2 stores data locally, and JUnit and Vitest are used for testing.",
        tags: ["Java 17", "Spring Boot", "React", "TypeScript", "H2", "JUnit", "Vitest"],
        github: "https://github.com/Eesa2323/Api-Rate-Limiter-And-Traffic-Control",
        live: "https://api-rate-limiter-and-traffic-contro.vercel.app/",
        images: ["apilimiter1.png", "apilimiter2.png", "apilimiter3.png", "apilimiter4.png"],
    },
}

if (projectModal && projectTriggers.length) {
    const modalKicker = document.querySelector("#modal-kicker")
    const modalTitle = document.querySelector("#modal-title")
    const modalDescription = document.querySelector("#modal-description")
    const modalTags = document.querySelector("#modal-tags")
    const modalGallery = document.querySelector("#modal-gallery")
    const modalPanel = projectModal.querySelector(".modal-panel")
    const lightbox = document.querySelector("#lightbox")
    const lightboxImage = document.querySelector("#lightbox-image")
    const main = projectModal.closest("main")
    const backgroundElements = [
        ...Array.from(document.body.children).filter((element) => element !== main),
        ...Array.from(main.children).filter(
            (element) => element !== projectModal && element !== lightbox,
        ),
    ]
    const previousInert = new Map()
    let modalOpener = null
    let lightboxOpener = null

    const setBackgroundInert = (inert) => {
        backgroundElements.forEach((element) => {
            if (inert) {
                if (!previousInert.has(element)) {
                    previousInert.set(element, element.inert)
                }
                element.inert = true
            } else {
                element.inert = previousInert.get(element) || false
                previousInert.delete(element)
            }
        })
    }

    const getFocusableElements = (container) =>
        Array.from(
            container.querySelectorAll(
                'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
        ).filter((element) => !element.closest("[inert]") && element.getClientRects().length > 0)

    const containTabFocus = (container, event) => {
        const focusableElements = getFocusableElements(container)
        if (!focusableElements.length) {
            event.preventDefault()
            return
        }

        const first = focusableElements[0]
        const last = focusableElements[focusableElements.length - 1]
        const focusIsOutside = !container.contains(document.activeElement)

        if (event.shiftKey && (document.activeElement === first || focusIsOutside)) {
            event.preventDefault()
            last.focus()
        } else if (
            !event.shiftKey &&
            (document.activeElement === last || focusIsOutside)
        ) {
            event.preventDefault()
            first.focus()
        }
    }

    const closeLightbox = () => {
        lightbox.classList.remove("open")
        lightbox.setAttribute("aria-hidden", "true")
        lightbox.inert = true
        projectModal.inert = false
        const opener = lightboxOpener
        lightboxOpener = null
        if (opener && opener.isConnected) opener.focus()
    }

    const closeModal = () => {
        if (lightbox && lightbox.classList.contains("open")) closeLightbox()
        projectModal.classList.remove("open")
        projectModal.setAttribute("aria-hidden", "true")
        projectModal.inert = true
        document.body.classList.remove("modal-open")
        setBackgroundInert(false)
        const opener = modalOpener
        modalOpener = null
        if (opener && opener.isConnected) opener.focus()
    }

    projectRows.forEach((row) => {
        row.addEventListener("click", (event) => {
            if (event.target.closest("a, button")) return
            const trigger = row.querySelector(".project-detail-trigger")
            if (trigger) trigger.click()
        })
    })

    projectTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const project = projects[trigger.dataset.project]
            if (!project) return
            modalKicker.textContent = project.kicker
            modalTitle.textContent = project.title
            modalDescription.textContent = project.description
            modalTags.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("")
            const modalGithub = document.querySelector("#modal-github")
            if (modalGithub) {
                modalGithub.href = project.github || "https://github.com/Eesa2323"
            }
            const modalLive = document.querySelector("#modal-live")
            if (modalLive) {
                if (project.live) {
                    modalLive.href = project.live
                    modalLive.hidden = false
                } else {
                    modalLive.hidden = true
                }
            }
            modalGallery.innerHTML = project.images
                .map(
                    (image, index) =>
                        `<figure><button class="gallery-image-trigger" type="button" aria-label="Enlarge ${project.title} screenshot ${index + 1}"><img src="images/${image}" alt="${project.title} screenshot ${index + 1}" loading="lazy"></button></figure>`,
                )
                .join("")
            modalOpener = trigger
            projectModal.inert = false
            if (lightbox) lightbox.inert = true
            setBackgroundInert(true)
            projectModal.classList.add("open")
            projectModal.setAttribute("aria-hidden", "false")
            document.body.classList.add("modal-open")
            window.setTimeout(() => {
                if (projectModal.classList.contains("open")) {
                    projectModal.querySelector(".modal-close").focus()
                }
            }, 50)
        })
    })

    projectModal.querySelectorAll("[data-modal-close]").forEach((element) => {
        element.addEventListener("click", closeModal)
    })

    if (lightbox && lightboxImage && modalGallery) {
        modalGallery.addEventListener("click", (event) => {
            const trigger = event.target.closest(".gallery-image-trigger")
            if (!trigger) return
            const img = trigger.querySelector("img")
            lightboxOpener = trigger
            projectModal.inert = true
            lightbox.inert = false
            lightboxImage.src = img.src
            lightboxImage.alt = img.alt
            lightbox.classList.add("open")
            lightbox.setAttribute("aria-hidden", "false")
            window.setTimeout(() => {
                if (lightbox.classList.contains("open")) {
                    lightbox.querySelector(".lightbox-close").focus()
                }
            }, 50)
        })

        lightbox.querySelectorAll("[data-lightbox-close]").forEach((element) => {
            element.addEventListener("click", closeLightbox)
        })

        lightbox.addEventListener("click", (event) => {
            if (event.target === lightbox) closeLightbox()
        })
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (lightbox && lightbox.classList.contains("open")) {
                closeLightbox()
                event.preventDefault()
            } else if (projectModal.classList.contains("open")) {
                closeModal()
                event.preventDefault()
            }
            return
        }

        if (event.key === "Tab") {
            if (lightbox && lightbox.classList.contains("open")) {
                containTabFocus(lightbox, event)
            } else if (projectModal.classList.contains("open")) {
                containTabFocus(modalPanel, event)
            }
        }
    })
}
