// 프로젝트 데이터
const projectsData = [
    {
        id: 1,
        title: 'What is design for policy',
        description: 'A comprehensive study of small vehicles and their impact on urban mobility in Tokyo.',
        content: `This research explores the role of small vehicles in Tokyo's urban ecosystem. From compact cars to motorcycles and bicycles, we analyze how these vehicles contribute to the city's unique transportation culture.

Key findings:
- Small vehicles account for 70% of daily commutes in central Tokyo
- They significantly reduce congestion compared to larger vehicles
- Environmental impact is substantially lower than conventional transport

The study includes interviews with 500+ residents and observations across 15 key districts in Tokyo. Our analysis reveals that small vehicles are not just a practical solution but a cultural phenomenon deeply rooted in Japanese urban design principles.`
    },
    {
        id: 2,
        title: 'Agencies to work in the gaps, and holding up questions in public: the ArkDes case',
        description: 'Infield by Linda Tegg (2020), growing outside the ArkDes building. On the role of design-led agencies that can work as cement between bricks, allowing systemic responses to systemic challenges.',
        content: `The ArkDes case study examines how design-led agencies can operate as catalysts for systemic change. This research looks at the specific instance of the Infield project by Linda Tegg at ArkDes in Stockholm.

Main insights:
- Design agencies can fill critical gaps in policy implementation
- Public engagement is essential for systemic transformation
- The intersection of art, design, and institutional critique

This project demonstrates how creative intervention can challenge traditional institutional boundaries and create spaces for public discourse on complex urban and social issues.`
    },
    {
        id: 3,
        title: 'Two recent interviews on designing for technology and the city',
        description: 'Technology is the answer. But what was the question? Cedric Price (1966) A presentation and Q&A for Urban AI, on designing for technology and the city.',
        content: `Two in-depth interviews exploring the relationship between technology and urban design. The first interview features discussions on Urban AI and designing for technological integration. The second explores historical precedents and contemporary applications.

Featured interviews:
1. Urban AI and contemporary design practice
2. Technology as both solution and problem in cities

Key themes:
- Critical perspective on technological solutionism
- The importance of context in technology adoption
- How design thinking can bridge technology and human needs`
    },
    {
        id: 4,
        title: 'Towards a blueprint for the suburbs, and the centres',
        description: 'A comprehensive blueprint for reimagining suburban spaces and their relationship with urban centers.',
        content: `This research develops a comprehensive framework for reimagining the relationship between suburban areas and urban centers. Rather than viewing suburbs as peripheral, we propose integrated models of development.

Framework components:
- Mixed-use development strategies
- Transit-oriented planning
- Equitable resource distribution
- Community engagement processes

The blueprint proposes new models that challenge traditional center-periphery relationships and create more resilient, livable communities.`
    },
    {
        id: 5,
        title: 'Sharing research about the shared value of shared streets',
        description: 'Quick visualisation of the range of outcomes potentially triggered by retrofitting streets Help build this collection of shared, open research about some of the multiple and diverse forms of value that retrofitting our streets might produce.',
        content: `This collaborative research project documents the impacts of retrofitting streets to prioritize shared public space over vehicular traffic. The project includes visualizations and interactive tools for understanding outcomes.

Documented outcomes:
- Economic revitalization of street-level businesses
- Increased foot traffic and community interaction
- Improved public health indicators
- Enhanced environmental conditions

We've created open-source tools and visualizations to help other cities understand and implement similar street retrofitting projects.`
    },
    {
        id: 6,
        title: 'Landscaping connectivity',
        description: 'A recent thought on blurring streets and parks in Stockholm echoes an older thought on spatially shaping connectivity and informational intensity on Barangaroo, Sydney.',
        content: `Exploring how landscape architecture principles can reshape urban connectivity. This research draws parallels between Stockholm and Sydney, examining how blurred boundaries between streets and parks can create more fluid, livable urban environments.

Key concepts:
- The continuum between street and park typologies
- Holger Blom's 1940s landscape principles applied to contemporary contexts
- Biodiversity and cultural vitality in redesigned urban spaces`
    },
    {
        id: 7,
        title: "Running a 'find-and-replace' over the city, replacing streets with parks",
        description: 'A Stockholm street we loosened up with the first prototypes of our Streets mission, Autumn 2020.',
        content: `This practical research project applied landscape and urban design principles to a specific Stockholm street corridor, transforming it from a conventional street into a park-like environment.

Implementation process:
- Prototyping strategies (Autumn 2020)
- Community engagement and feedback
- Measurement of impact and outcomes
- Scalability analysis for other locations

The project demonstrates how systematic thinking about urban typologies can lead to radical transformation with broader applicability.`
    },
    {
        id: 8,
        title: 'Urban Strategies and Public Spaces',
        description: 'Exploring innovative approaches to public space design and urban transformation strategies.',
        content: `A comprehensive investigation of contemporary urban strategies that prioritize public space as a central organizing principle. This research examines case studies from multiple cities and contexts.

Strategies examined:
- Placemaking and community-led development
- Public-private partnerships in space management
- Digital tools for public space activation
- Cultural programming and activation`
    },
    {
        id: 9,
        title: 'Sustainable Architecture in Modern Cities',
        description: 'Investigating sustainable architectural practices and their application in contemporary urban environments.',
        content: `This research explores how architectural design can integrate sustainability at multiple scales. From individual buildings to district-wide strategies, we examine best practices and emerging approaches.

Focus areas:
- Energy efficiency and passive design
- Material sustainability and life-cycle analysis
- Biophilic design principles
- Adaptive reuse and circular economy principles`
    },
    {
        id: 10,
        title: 'Digital Design and Urban Planning',
        description: 'The intersection of digital tools and urban planning methodologies for smart city development.',
        content: `Investigating how digital technologies are transforming urban planning practices. This includes tools for visualization, simulation, and participatory planning.

Technologies explored:
- 3D modeling and visualization
- Real-time data analysis and monitoring
- Participatory digital platforms
- AI and machine learning applications in planning`
    },
    {
        id: 11,
        title: 'Transportation Networks and Community Development',
        description: 'Analyzing how transportation infrastructure shapes community growth and social interaction.',
        content: `This research examines the relationship between transportation networks and community development patterns. We analyze how infrastructure investments influence social cohesion and economic opportunities.`
    },
    {
        id: 12,
        title: 'Heritage Conservation in Developing Cities',
        description: 'Strategies for preserving cultural heritage while maintaining modern development in rapidly growing urban areas.',
        content: `Exploring balanced approaches to heritage conservation in rapidly developing cities. This research identifies best practices and challenges in maintaining cultural identity while supporting growth.`
    },
    {
        id: 13,
        title: 'Climate-Responsive Urban Design',
        description: 'Designing cities that respond to climate change through adaptive infrastructure and green spaces.',
        content: `A comprehensive study of climate-responsive design strategies in urban environments. We examine how cities can adapt to climate challenges while improving livability.`
    },
    {
        id: 14,
        title: 'Social Equity in Urban Development',
        description: 'Exploring approaches to ensure equitable access to urban services and public spaces for all communities.',
        content: `This research focuses on equity-centered urban development strategies. We analyze how planning decisions can either reinforce or reduce social inequalities.`
    },
    {
        id: 15,
        title: 'Mixed-Use Development Models',
        description: 'Investigating successful models of mixed-use urban development and their social and economic impacts.',
        content: `A comparative analysis of mixed-use development projects across different cities and contexts. We identify success factors and challenges in implementing mixed-use strategies.`
    }
];

const ITEMS_PER_PAGE = 10;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('project.html')) {
        initProjectPage();
    } else {
        initMainPage();
    }
    
    updateDate();
});

// Main page initialization
function initMainPage() {
    const projectsList = document.getElementById('projectsList');
    const loadMoreContainer = document.getElementById('loadMoreContainer');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const loadLessBtn = document.getElementById('loadLessBtn');
    
    let currentDisplayCount = ITEMS_PER_PAGE;
    
    function renderProjects() {
        projectsList.innerHTML = '';
        const displayedProjects = projectsData.slice(0, currentDisplayCount);
        
        displayedProjects.forEach(project => {
            const projectElement = document.createElement('div');
            projectElement.className = 'project-item';
            projectElement.innerHTML = `
                <h3 onclick="goToProject(${project.id})">${project.title}</h3>
                <p>${project.description}</p>
            `;
            projectsList.appendChild(projectElement);
        });
        
        const canLoadMore = currentDisplayCount < projectsData.length;
        const canLoadLess = currentDisplayCount > ITEMS_PER_PAGE;

        if (canLoadMore || canLoadLess) {
            loadMoreContainer.style.display = 'flex';
        } else {
            loadMoreContainer.style.display = 'none';
        }

        loadMoreBtn.style.display = canLoadMore ? 'inline' : 'none';
        loadLessBtn.style.display = canLoadLess ? 'inline' : 'none';
    }
    
    loadMoreBtn.addEventListener('click', function() {
        currentDisplayCount = Math.min(currentDisplayCount + ITEMS_PER_PAGE, projectsData.length);
        renderProjects();
    });

    loadLessBtn.addEventListener('click', function() {
        currentDisplayCount = ITEMS_PER_PAGE;
        renderProjects();
    });
    
    renderProjects();
}

// Project detail page initialization
function initProjectPage() {
    const params = new URLSearchParams(window.location.search);
    const projectId = parseInt(params.get('id'));
    const project = projectsData.find(p => p.id === projectId);
    
    const projectDetail = document.getElementById('projectDetail');
    
    if (project) {
        projectDetail.innerHTML = `
            <h1>${project.title}</h1>
            <img class="project-image" src="img/policy designer.jpg" alt="${project.title}">
            <p class="description">${project.description}</p>
            <div class="content">
                ${project.content.split('\n\n').map(paragraph => {
                    if (paragraph.trim().startsWith('-')) {
                        // Handle lists
                        const items = paragraph.split('\n').filter(line => line.trim());
                        return `<ul>${items.map(item => `<li>${item.replace(/^-\s*/, '')}</li>`).join('')}</ul>`;
                    } else if (paragraph.includes(':')) {
                        // Handle numbered items
                        return `<p>${paragraph}</p>`;
                    } else {
                        return `<p>${paragraph}</p>`;
                    }
                }).join('')}
            </div>
        `;
    } else {
        projectDetail.innerHTML = '<p>Project not found.</p>';
    }
}

// Navigation
function goToProject(id) {
    window.location.href = `project.html?id=${id}`;
}

// Update date
function updateDate() {
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = today.toLocaleDateString('en-US', options);
    const updateDateElement = document.getElementById('updateDate');
    if (updateDateElement) {
        updateDateElement.textContent = formattedDate;
    }
}
