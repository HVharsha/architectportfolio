export interface Project {
  id: string
  title: string
  category: "Residential" | "Commercial" | "Project" | "Hospitality" |"Institutional"
  location: string
  year: string
  thumbnail: string
  images: string[]
  description: string
  concept: string
  approach: string
  materials: string[]
  tools: string[]
  area: string
  client: string
  status: "Completed" | "In Progress" | "Graduation Project" |"Constructed"|"Works"
}

export const projects: Project[] = [
  {
    id: "Shalini's-residence",
    title: "Ms Shalini's Residence",
    category: "Residential",
    location: "Bengaluru, Karnataka",
    year: "2025",
    thumbnail: "/projects/shaliniresidence/frontelevation.png",
    images: [
      "/projects/shaliniresidence/img1.png","/projects/shaliniresidence/img2.png","/projects/shaliniresidence/img3.png",
      "/projects/shaliniresidence/img4.png","/projects/shaliniresidence/img5.png","/projects/shaliniresidence/img6.png",
      "/projects/shaliniresidence/img7.png","/projects/shaliniresidence/img8.png",
    ],
    description: "A four-level contemporary independent residence designed with clear functional zoning and integrated outdoor amenities.",
    concept: "The expansive site features a front pool and parking area. The ground floor contains a dedicated office space, while the first floor houses the main living areas, kitchen, dining, and master bedroom. Two bedrooms occupy the second floor, and the top level features a bedroom complemented by recreational spaces including a gym and home theater.",
    approach: "The design follows a user-centric and function-oriented approach, organizing spaces vertically to ensure privacy, efficiency, and comfort. Public and work-related areas are placed at lower levels for easy access, while private bedrooms occupy upper floors to maintain seclusion. Recreational spaces are located at the top to create a calm retreat away from daily activities, with emphasis on natural light, ventilation, and smooth circulation throughout the residence.",
    materials: ["Exposed concrete", "Pool-Grade Tiles", "Metal Railings & Screens", "Low-iron glass", "Natural stone"],
    tools: ["Rhino 3D", "Navisworks", "AutoCAD", "Revit"],
    area: "485 sqm",
    client: "Private",
    status: "Completed"
  },

  {
    id: "Dollar-Bird",
    title: "Dollar Bird Solutions Redefined",
    category: "Commercial",
    location: "Mysuru, Karnataka",
    year: "2024",
    thumbnail: "/projects/dollarbird/thumbnail.png",
    images: [
      "/projects/dollarbird/img1.png",
      "/projects/dollarbird/img2.png",
      "/projects/dollarbird/img3.png",
      "/projects/dollarbird/img4.png",
      "/projects/dollarbird/img5.png",
    ],
    description: "A modern, minimalist office interior redesign for Dollarbird Solutions that enhances productivity through clean lines, functional planning, and a refined professional ambience.",
    concept: "The design is rooted in a minimalist and modern aesthetic that reflects the innovative character of the software company. Neutral colors and refined materials are used to create a calm and professional environment. Open and collaborative spaces promote interaction while maintaining visual order. Natural elements and soft lighting add warmth and balance to the overall interior.",
    approach: "The interior layout is reorganized to enhance workflow efficiency and spatial clarity. Carefully selected materials such as marble, laminate, granite, and textured carpets ensure durability and visual consistency. Key areas like reception, collaboration zones, and workspaces are designed with distinct yet cohesive identities. Lighting, circulation, and indoor greenery are strategically integrated to improve comfort and user experience.",
    materials: ["Petra grey Marble", "Vetrified Tile", "Black Granite", "Grey Carpet"],
    tools: ["Grasshopper", "Lumion", "Enscape", "SketchUp"],
    area: "1,150 sqm",
    client: "Private",
    status: "Completed"
  },

  {
    id: "Gsss-SOaW",
    title: "GSSS School of Architecture for Women",
    category: "Institutional",
    location: "Mysuru, Karnataka",
    year: "2023",
    thumbnail: "/projects/gsss/thumbnail.png",
    images: [
      "/projects/gsss/img1.png","/projects/gsss/img2.png","/projects/gsss/img3.png",
      "/projects/gsss/img4.png","/projects/gsss/img5.png","/projects/gsss/img6.png","/projects/gsss/img7.png",
    ],
    description: "An institutional academic campus designed in a contemporary interpretation of Greco-Roman classical architecture, creating a structured and inspiring learning environment for architectural education.",
    concept: "The design is inspired by Greco-Roman classical architecture, symbolizing knowledge, order, and academic permanence. Symmetry and proportion guide the overall massing and façade composition. Classical elements such as pediments, entablatures, pilasters, and Corinthian columns define the architectural language. The building is conceived as a learning tool, allowing students to experience classical architecture in a contemporary institutional setting.",
    approach: "The campus is planned with clear functional zoning for academic, administrative, and support spaces. Ground-floor blocks are separated to meet fire safety regulations and streamline circulation. Upper floors reconnect the blocks to create architectural continuity and efficient internal movement. Landscaped open spaces and a base-body-crown elevation hierarchy enhance environmental comfort and institutional identity.",
    materials: ["Reinforced Cement Concrete (RCC)", "Cement Plaster with Exterior Emulsion Paint", "Precast / Cast-in-situ Classical Moldings", "Stone & Vitrified Tiles", "MS / GI Railings and Balustrades", "Granite / Kota Stone"],
    tools: ["Rhino 3D", "AutoCAD", "Revit", "Navisworks","Photoshop", "SketchUp"],
    area: "8,098 sqm",
    client: "Geetha Shishu Shikshana Sangha Trust",
    status: "Constructed"
  },

  {
    id: "Rao-villa",
    title: "Rao Villa Interior",
    category: "Hospitality",
    location: "Abu Dhabi, UAE",
    year: "2023",
    thumbnail: "/projects/raovilla/thumbnail.png",
    images: [
      "/projects/raovilla/img1.png","/projects/raovilla/img2.png","/projects/raovilla/img3.png","/projects/raovilla/img4.png",
      "/projects/raovilla/img5.png","/projects/raovilla/img6.png","/projects/raovilla/img7.png","/projects/raovilla/img8.png",
      "/projects/raovilla/img9.png","/projects/raovilla/img10.png","/projects/raovilla/img11.png","/projects/raovilla/img12.png",
      "/projects/raovilla/img13.png","/projects/raovilla/img14.png","/projects/raovilla/img15.png","/projects/raovilla/img16.png",
    ],
    description: "Rao Villa interior design creates a timeless and calming living environment through natural materials, warm neutral tones, and thoughtfully crafted spaces.",
    concept: "The interior concept for Rao Villa, Vizag is centered on naturalness, timelessness, and spatial calmness, creating a serene and slow-living atmosphere. Natural materials, warm neutral tones, and green pockets enhance the sensory experience of the spaces. Inspired by the stone steps of the Varanasi river, the design aims to be poetic, experiential, and gracefully enduring over time.",
    approach: "The design approach for Rao Villa, Vizag is rooted in naturalness, timelessness, and spatial ctscalmness, creating a serene and slow-living atmosphere. Natural materials, warm neutral tones, and green pockets enhance spatial clarity and sensory comfort. Inspired by the poetic imagery of the Varanasi river steps and quiet moments under a raintree, the design aims to be experiential and gracefully enduring.",
    materials: ["Marble Wall", "Marble Floor", "RUG", "Wood", "Emulsion Paint"],
    tools: ["Grasshopper", "Solar analysis tools", "Physical light models", "CFD simulation"],
    area: "12,000 sq ft",
    client: "Private",
    status: "Completed"
  },

  {
    id: "jay-residence",
    title: "Mr Jay's Residence",
    category: "Residential",
    location: "Coimbatore, India",
    year: "2022",
    thumbnail: "/projects/jaysresidence/thumbnail.png",
    images: [
      "/projects/jaysresidence/img1.png","/projects/jaysresidence/img2.png","/projects/jaysresidence/img3.png",
      "/projects/jaysresidence/img4.png","/projects/jaysresidence/img5.png","/projects/jaysresidence/img6.png",
      "/projects/jaysresidence/img7.png","/projects/jaysresidence/img8.png","/projects/jaysresidence/img9.png",
      "/projects/jaysresidence/img10.png","/projects/jaysresidence/img11.png",
    ],
    description: "A ski-in/ski-out residence that emerges from the mountainside, minimizing its footprint while maximizing views.",
    concept: "The design of Mr. Jay’s Residence in Coimbatore is driven by the dialogue between metal and history, where handcrafted elements reflect tradition and cultural memory. A sacred character and Indian spatial sensibility are expressed through thoughtful proportions and transitions, balanced with a contemporary design approach. The contrast of cold and warm tones creates a rich sensory experience within the interiors. Materiality is emphasized through Indian stone, copper, wood, and planting, reinforcing openness, texture, and a strong sense of Indianness.",
    approach: "The design approach explores the fundamental question of what defines an Indian house, drawing from cultural memory, daily rituals, and lived experiences. It is informed by phenomenology, focusing on how spaces are felt, used, and remembered rather than just how they look. The interior is conceived as a sequence of calm, meaningful spaces that encourage pause and inward reflection. Through light, materiality, and spatial transitions, the design creates an environment that supports contemplation, comfort, and a sense of belonging.",
    materials: ["Indian Stone", "Copper", "Wood", "Planting"],
    tools: ["SketchUp", "Lumion", "Energy modeling", "Snow load analysis"],
    area: "720 sqm",
    client: "Private",
    status: "Completed"
  },

  {
    id: "Bim-project",
    title: "BIM Project",
    category: "Project",
    location: "NA",
    year: "2022",
    thumbnail: "/projects/bimproject/thumbnail.png",
    images: [
      "/projects/bimproject/7.jpg",
      "/projects/bimproject/8.jpg",
      "/projects/bimproject/9.jpg","/projects/bimproject/10.jpg",
    ],
    description: "A comprehensive Building Information Modeling (BIM) project integrating architectural, structural, and MEP systems to achieve coordinated design, clash-free execution, and performance-driven outcomes.",
    concept: "The project is developed around an integrated BIM workflow where architecture, structure, and services are modeled within a single coordinated digital environment. Emphasis is placed on constructability, accuracy, and real-time coordination between disciplines. Detailed BIM models support visualization, quantity accuracy, and design validation at every stage. Sustainability and efficiency are embedded through energy and carbon performance analysis.",
    approach: "The workflow began with detailed architectural modeling, followed by structural and MEP integration to ensure spatial and functional alignment. Clash detection was performed iteratively to identify and resolve conflicts before construction. Energy analysis was conducted to evaluate building orientation, envelope performance, and operational efficiency. The model was refined through continuous coordination, ensuring design clarity and execution readiness.",
    materials: ["NA"],
    tools: ["AutoCAD", "Revit", "Navisworks", "Lumion", "Enscape"],
    area: "NA",
    client: "NA",
    status: "Completed"
  },

  {
    id: "3star-hotel",
    title: "3 Star Hotel",
    category: "Hospitality",
    location: "Sagara, Karnataka",
    year: "2018",
    thumbnail: "/projects/3star/thumbnail.png",
    images: [
      "/projects/3star/1.jpg",
      "/projects/3star/2.jpg","/projects/3star/3.png",
    ],
    description: "A climate-responsive 3-star hotel in Sagara designed to maximize views, landscape integration, and experiential hospitality.",
    concept: "The project is envisioned as The Green Escape, where architecture becomes an extension of nature.The form evolves from a simple square footprint into a curved configuration that opens toward the water body.Spatial hierarchy is defined through volumetric separations for different user groups and functions.Private balconies and terraces act as transitional spaces, blending indoor comfort with tropical outdoor living.",
    approach: "The site is strategically oriented to capitalize on Sagara’s tropical climate and scenic water views.All rooms are planned to maintain unobstructed visual connections to the landscape and water body.The layout prioritizes circulation efficiency while ensuring privacy across accommodation categories.Landscape, built form, and open spaces are carefully integrated to enhance tranquility and guest experience.",
    materials: ["Exposed concrete", "Natural stone flooring", "Glass railings", "Natural landscaping", "Wooden finishes"],
    tools: ["SketchUp", "Lumion", "Photoshop", "AutoCAD"],
    area: "12000 sqm",
    client: "Private",
    status: "Completed"
  },

  {
    id: "Graduation-project",
    title: "Knowledge Management Centre",
    category: "Institutional",
    location: "Mysore, Karnataka",
    year: "2019",
    thumbnail: "/projects/graduationproject/thumbnail.png",
    images: [
      "/projects/graduationproject/thumbnail.png",
      "/projects/graduationproject/1.png",
      "/projects/graduationproject/2.png","/projects/graduationproject/3.jpg",
    ],
    description: "A comprehensive Building Information Modeling (BIM) project integrating architectural, structural, and MEP systems to achieve coordinated design, clash-free execution, and performance-driven outcomes.",
    concept: "The Knowledge Management Centre, developed as my 7th semester architectural design project in Mysuru city, represents a thoughtful integration of educational and public spaces within its urban context.Strategically positioned along Hunsur Road with the scenic Kukaralli Lake as its backdrop, the facility creates an inspiring environment for learning and community engagement. The project's design emphasizes the vital role of libraries as democratic spaces that foster intellectual growth and social interaction in our digital age. By carefully orchestrating the interplay between public and semi-public zones, the design promotes both focused study and collaborative learning. The Knowledge Management Centre exemplifies the modern vision of libraries as dynamic, multi-functional spaces that adapt to evolving user needs while democratizing knowledge and fostering community development.",
    approach: "An interconnected double-height space creates a seamless spatial experience, eliminating the sense of confinement within a traditional rectangular room. Simultaneously, it maintains a sense of personal space, fostering focus and concentration. The library floors are strategically designed to ensure visual connectivity and ease of while preserving the access essence of openness.The Knowledge Management Centre features a primary pedestrian gateway leading to three distinct entrances: central for the library and two sides for the auditorium, ensuring smooth circulation flow. Car parking occupies the southern portion while bus parking, basement access, and service areas are placed along the north. An amphitheater situated at the rear provides a natural outdoor venue for community activities.",
    materials: ["NA"],
    tools: ["AutoCAD", "Revit", "Navisworks", "Lumion", "Enscape"],
    area: "10,115 sqm",
    client: "NA",
    status: "Graduation Project"
  },

  {
    id: "Graduation-project2",
    title: "The Eco Tower",
    category: "Commercial",
    location: "Pune, India",
    year: "2020",
    thumbnail: "/projects/ecotower/thumbnail.png",
    images: [
      "/projects/ecotower/1.png","projects/ecotower/2.png","projects/ecotower/3.png",
      "projects/ecotower/4.jpg","projects/ecotower/5.jpg","projects/ecotower/6.jpg",
      "projects/ecotower/7.jpg",
    ],
    description: "A mixed-use high-rise development in Pune integrating commercial, residential, and public spaces through sustainable design and vertical connectivity.",
    concept: "The Eco Tower is conceived as a response to rapid urbanization and land scarcity in metropolitan cities like Pune.The project combines residential, commercial, retail, and public functions within a single vertical structure to promote compact urban living.Sustainability is central to the concept, incorporating passive design strategies, green technologies, and climate-responsive planning.Sky gardens and elevated public spaces reconnect occupants with nature at multiple levels.The design fosters community interaction while reducing environmental impact and transportation dependency.",
    approach: "The site planning ensures seamless connectivity between the Commercial Tower, Residential Tower, Mall, and Hypermarket with clearly defined entries.Building forms are oriented and shaped to minimize vortex effect and improve wind performance.Sky gardens and sky tracks are strategically introduced to enhance ventilation, create microclimates, and serve as social spaces.Sun path analysis informs façade design and massing to optimize daylight and reduce heat gain.Efficient circulation, parking distribution, and service zoning support smooth operation of the mixed-use complex.",
    materials: ["NA"],
    tools: ["AutoCAD", "Revit", "Navisworks", "Lumion", "Enscape"],
    area: "50,585 sqm",
    client: "NA",
    status: "Graduation Project"
  },

   {
    id: "works",
    title: "Rhino 3D & Grasshopper Works",
    category: "Project",
    location: "Mysuru, India",
    year: "2023",
    thumbnail: "/projects/works/thumbnail.png",
    images: [
      "/projects/works/1.png","/projects/works/2.png","/projects/works/3.png",
      "/projects/works/4.png","/projects/works/5.png","/projects/works/6.jpg",
      
    ],
    description: "Parametric form explorations and detailed furniture designs developed using Rhino–Grasshopper workflows and precise technical drawings.",
    concept: "NA",
    approach: "NA",
    materials: ["NA"],
    tools: [ "Navisworks", "Rhino 3D"],
    area: "NA",
    client: "NA",
    status: "Works"
  },
]

export const categories = ["All", "Residential", "Commercial", "Urban", "Hospitality"] as const
export type Category = typeof categories[number]
