package com.perfectbuilding.backend.config;

import com.perfectbuilding.backend.entity.Project;
import com.perfectbuilding.backend.entity.ServiceOffering;
import com.perfectbuilding.backend.repository.ProjectRepository;
import com.perfectbuilding.backend.repository.ServiceOfferingRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
@org.springframework.boot.autoconfigure.condition.ConditionalOnProperty(name = "app.seed", havingValue = "true")
public class DataSeeder {

    @Bean
    CommandLineRunner seedDatabase(ProjectRepository projectRepo, ServiceOfferingRepository serviceRepo) {
        return args -> {
            if (projectRepo.count() == 0) {
                projectRepo.saveAll(List.of(
                        makeProject("Luxury Duplex Villa", "Residential", "Patna, Bihar", "3200 Sq. Ft.", "2024",
                                "A contemporary duplex residence designed with spacious living zones, natural daylighting, premium facade finishes, and durable RCC framing.",
                                List.of("Architectural planning & 3D elevation", "RCC structure & turnkey construction", "Modern exterior lighting & landscaping")),
                        makeProject("Commercial Complex", "Commercial", "Danapur, Bihar", "8500 Sq. Ft.", "2024",
                                "Multi-level commercial building featuring efficient retail layouts, glass facade frontage, dedicated parking access, and fire-safe circulation.",
                                List.of("Structural engineering & load optimization", "Commercial facade glazing & cladding", "On-time delivery with site supervision")),
                        makeProject("Premium Bungalow", "Residential", "Patna, Bihar", "2800 Sq. Ft.", "2023",
                                "A thoughtfully planned family bungalow balancing classic proportions with modern comforts, Vastu-aligned layouts, and elegant terrace spaces.",
                                List.of("Custom floor planning & elevation design", "High-grade waterproofing & masonry", "Complete interior finishing package")),
                        makeProject("Shopping Mall", "Commercial", "Patna, Bihar", "12000 Sq. Ft.", "2023",
                                "A high-footfall retail destination engineered for durability, wide spans, smooth visitor flow, and impactful storefront visibility.",
                                List.of("Large-span commercial framing", "MEP coordination & utility planning", "Quality checks across every construction stage")),
                        makeProject("Luxury Interior", "Interior", "Patna, Bihar", "4000 Sq. Ft.", "2025",
                                "Bespoke residential interior transformation combining warm wood textures, false ceiling lighting design, modular storage, and refined furnishings.",
                                List.of("3D interior visualization & material curation", "Custom false ceiling & ambient lighting", "Modular cabinetry & premium stone finishes")),
                        makeProject("RPM Mall", "Commercial", "Begusarai, Bihar", "4000 Sq. Ft.", "2025",
                                "A landmark retail and office hub in Begusarai featuring contemporary architecture, bold frontage lighting, and efficient floor utilization.",
                                List.of("Architectural consultancy & elevation", "Turnkey civil & finishing execution", "Durable exterior elevation materials"))
                ));
            }

            if (serviceRepo.count() == 0) {
                serviceRepo.saveAll(List.of(
                        makeService("architectural-consultancy", "Architectural Consultancy", "PencilRuler",
                                "Innovative architectural designs that combine aesthetics with functionality and future-ready solutions.",
                                List.of("Concept layouts & 2D floor plans", "3D front & side elevations", "Sunlight & ventilation optimization", "Municipal approval drawing support")),
                        makeService("structural-design", "Structural Design", "Building2",
                                "Safe, strong and cost-effective structural designs engineered by experienced specialists.",
                                List.of("Foundation, column & beam detailing", "RCC slab & staircase drawings", "Seismic-resistant calculations", "Bar bending schedules (BBS)")),
                        makeService("construction-services", "Construction Services", "House",
                                "Residential, commercial and industrial construction delivered with unmatched quality and precision.",
                                List.of("Turnkey residential & commercial builds", "Certified cement & steel sourcing", "Waterproofing, plumbing & electrical", "Milestone-based progress tracking")),
                        makeService("interior-design", "Interior Design", "Sofa",
                                "Beautiful and functional interiors that reflect your style and elevate everyday living.",
                                List.of("3D interior renders & mood boards", "Modular kitchens & wardrobes", "False ceiling & ambient lighting", "Furniture layout & decor styling")),
                        makeService("site-supervision", "Site Supervision", "HardHat",
                                "Regular monitoring and quality checks to ensure safe, accurate execution on-site.",
                                List.of("Daily/weekly engineering inspections", "Material quality & cube testing", "Schedule & contractor coordination", "Transparent progress updates")),
                        makeService("building-planning", "Building Planning", "Compass",
                                "Smart and efficient space planning with accurate 2D plans and 3D visualizations.",
                                List.of("Plot utilization & setback planning", "Multi-floor residential & retail layouts", "Staircase, lift & parking circulation", "Walkthrough-ready 3D previews")),
                        makeService("cost-estimation", "Cost Estimation", "Calculator",
                                "Accurate estimation and budget planning to keep your project on track without surprises.",
                                List.of("Detailed BOQ & material quantities", "Stage-wise budget forecast", "Material grade comparison", "Value engineering to optimize cost")),
                        makeService("renovation-remodeling", "Renovation & Remodeling", "Hammer",
                                "Transforming existing spaces with modern renovation, strengthening, and remodeling solutions.",
                                List.of("Structural assessment & strengthening", "Facade modernization & waterproofing", "Kitchen, bath & layout remodeling", "Minimal-disruption phased execution"))
                ));
            }
        };
    }

    private Project makeProject(String title, String category, String location, String area, String year, String desc, List<String> highlights) {
        Project p = new Project();
        p.setTitle(title);
        p.setCategory(category);
        p.setLocation(location);
        p.setArea(area);
        p.setCompletionYear(year);
        p.setStatus("Completed");
        p.setDescription(desc);
        p.setHighlights(highlights);
        return p;
    }

    private ServiceOffering makeService(String slug, String title, String iconName, String shortDesc, List<String> deliverables) {
        ServiceOffering s = new ServiceOffering();
        s.setSlug(slug);
        s.setTitle(title);
        s.setIconName(iconName);
        s.setShortDesc(shortDesc);
        s.setDetails(shortDesc);
        s.setDeliverables(deliverables);
        return s;
    }
}
