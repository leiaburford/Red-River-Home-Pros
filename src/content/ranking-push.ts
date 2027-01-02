export type RankingFaq = { question: string; answer: string };
export type RankingLink = { href: string; anchor: string };

export type RankingPage = {
  h1: string;
  heading: string;
  paragraphs: string[];
  faq: RankingFaq;
};

export const RANKING_PAGES: Record<string, RankingPage> = {
  "/services/hvac/shreveport": {
    h1: "HVAC Repair, Heating & Cooling in Shreveport, LA",
    heading: "Deciding Between HVAC Repair and Replacement in Shreveport",
    paragraphs: [
      "Before requesting an HVAC visit, write down what the system is doing and when the problem started. Useful details include whether the indoor fan runs, whether the air from the vents feels different from usual, any error code on the thermostat, and which rooms are affected. Those notes help a technician understand an intermittent problem that may not be happening when they arrive.",
      "If the recommendation is to replace the equipment, ask for a separate repair quote when repair is still possible. Compare the full scope of each replacement estimate: the model numbers, removal of old equipment, any ductwork or thermostat changes, permits, and the labor and parts warranties. Ask whether the proposed system size is based on a load calculation for the house rather than simply matching the size of the old unit. Tell the contractor if the home has had an addition or major changes to insulation or windows.",
      "For a home in Highland, Broadmoor, or another part of Shreveport, mention whether the air handler is in the attic, a closet, or under the house, and note any access limitations. Clear the path to the equipment before the appointment if it is safe to do so. If you smell gas or a carbon monoxide alarm sounds, leave the house and contact emergency services from outside.",
    ],
    faq: {
      question: "What should I ask before replacing an HVAC system in Shreveport?",
      answer:
        "Ask for the equipment model numbers, the basis for the system size, the ductwork included, permit responsibilities, and written parts and labor warranties. Request a repair option as well if the existing system can be repaired.",
    },
  },
  "/services/construction-remodeling/shreveport": {
    h1: "Residential General Contractors & Remodeling in Shreveport, LA",
    heading: "How to Compare Remodeling Bids for a Shreveport Home",
    paragraphs: [
      "Give each residential general contractor the same written description of the project. For a kitchen, list which cabinets and appliances will change, whether any plumbing will move, and who is buying the fixtures. For an addition or a bathroom renovation, include sketches and photos of the existing space. When contractors price different scopes, the lowest bid may simply leave out work that the others included.",
      "Look for allowances in each estimate, such as a set amount for tile, lighting, or countertops. Ask what happens to the price and schedule if the selected material costs more, or if demolition reveals hidden damage. The contract should say how changes are approved in writing, when payments are due, and who disposes of debris.",
      "Check any required Louisiana contractor license with the Louisiana State Licensing Board for Contractors, and ask for proof of insurance. Find out who on the contractor's team handles subcontractors and site safety. If the Shreveport home was built before 1978 and the work will disturb painted surfaces, ask how the contractor will handle lead-based paint requirements. Before signing, agree on a plan for living in the house during construction, including which bathroom, kitchen, and entrance you can continue to use.",
    ],
    faq: {
      question: "How do I make remodeling quotes comparable?",
      answer:
        "Send every contractor the same scope, and compare materials, allowances, demolition, disposal, permits, payment schedules, and written change-order terms side by side.",
    },
  },
  "/services/water-damage-restoration/bossier-city": {
    h1: "Water Damage Restoration in Bossier City, LA: Leaks, Mold & Storms",
    heading: "What to Document After Water Damage in Bossier City",
    paragraphs: [
      "Once everyone is safe and the source of the water has been stopped, if that can be done without risk, take photos and video before moving damaged items. Capture wide views of each affected room and closer views of flooring, baseboards, furniture, and appliances. Stay out of standing water if outlets, cords, or electrical equipment may be affected.",
      "Write down when you discovered the problem and where the water seemed to come from. A supply-line leak, a roof leak, a sewer backup, and rising water from outside can be treated differently by insurers. Standard homeowners insurance generally does not cover flooding, so keep the details of both homeowners and flood policies handy if you have them.",
      "Ask a Bossier City restoration company to separate its estimate into water extraction, drying, removal of materials, and rebuilding. Find out how it will measure whether walls and floors are dry, who monitors the drying equipment, and whether the equipment is billed daily. Save receipts for anything you spend to limit further damage.",
      "If you rent, notify the landlord or property manager as well. People near Barksdale Air Force Base who are preparing for a move should also tell the mover about items that may need drying or disposal before packing.",
    ],
    faq: {
      question: "Does homeowners insurance cover flood water in Bossier City?",
      answer:
        "Standard homeowners policies generally exclude flooding from outside the home, which usually requires separate flood coverage. Coverage for a sudden indoor leak depends on the policy, so ask the insurer about the specific source of the water.",
    },
  },
  "/services/hvac/bossier-city": {
    h1: "HVAC Repair & Air Conditioning Service in Bossier City, LA",
    heading: "Preparing for an HVAC Repair Visit in Bossier City",
    paragraphs: [
      "A few observations can make an HVAC repair appointment more productive. Note the thermostat setting and the temperature it displays, and check whether the display is blank. If it is safe and accessible, look at the air filter and note when it was last changed. Do not remove electrical panels or open the equipment yourself.",
      "Air conditioning service and heat pump service are not always the same visit, so say which type of system you have if you know it. A photo of the equipment label can help identify the model. Mention whether the problem occurs only during heating, only during cooling, or at a particular time of day. If water is collecting around the indoor unit, tell the contractor, and stop using the system if water is spreading or approaching electrical parts.",
      "For Bossier City rentals, check the lease before arranging work, because the owner or property manager may need to approve repairs. Military households moving to or from Barksdale Air Force Base can include their arrival or departure date when describing the timing. When comparing replacement quotes, ask whether duct repairs, electrical changes, a condensate safety switch, and removal of the old unit are included, so estimates cover the same work.",
    ],
    faq: {
      question: "What information helps with an HVAC repair request in Bossier City?",
      answer:
        "Include the system type, thermostat readings, when the problem started, and where the indoor equipment is located. Renters should also confirm whether the landlord needs to approve the repair.",
    },
  },
  "/services/water-damage-restoration/shreveport": {
    h1: "Storm Damage & Water Damage Restoration in Shreveport, LA",
    heading: "Coordinating Roof, Tree, and Water Cleanup After a Shreveport Storm",
    paragraphs: [
      "After a storm, several kinds of work may be needed at the same house, and doing them in a sensible order limits repeat damage. First, check for immediate hazards from a safe location. Stay away from downed power lines, unstable trees, and sagging ceilings. Call emergency services if there is an immediate danger.",
      "Next, arrange to keep additional rain out. A roofer can assess whether temporary covering is needed, while a tree service may need to remove a limb before anyone can reach the roof. Ask each contractor how its work depends on the others, and avoid climbing onto a wet or damaged roof yourself.",
      "Inside the home, restoration work focuses on removing water, drying materials, and deciding what cannot be saved. Ask for moisture readings from the rooms that were wet and from adjoining spaces. Keep a shared record of photos, contractor visits, and insurance communications so each company is working from the same timeline.",
      "For older Shreveport houses, mention plaster walls, original wood floors, or other materials you would like to preserve before removal begins. It is reasonable to ask whether those materials can be dried and saved, although contamination or the extent of damage may rule that out. Get the final reconstruction scope in writing separately from the emergency cleanup.",
    ],
    faq: {
      question: "What should happen first after a tree or storm damages a Shreveport home?",
      answer:
        "Address immediate safety hazards first. Then coordinate making the building weather-tight with water removal and drying, keeping photos and notes for the insurer and contractors.",
    },
  },
  "/services/water-damage-restoration/keithville": {
    h1: "Mold Removal & Water Damage Restoration in Keithville, LA",
    heading: "Finding the Moisture Source Before Mold Removal in Keithville",
    paragraphs: [
      "Removing visible mold will not solve the problem if the area stays damp. Before cleanup begins, try to identify where the moisture is coming from. Look for a recent plumbing leak, staining below the ceiling, condensation on pipes, or dampness in a crawl space. From outside, check whether gutters overflow or downspouts release water next to the foundation.",
      'For a Keithville property where the crawl space, well equipment, or outbuildings are part of the concern, describe each location separately. A request that says only "mold in the house" does not tell a contractor whether the area is a bathroom wall, an attic, or the space beneath the floor. Photos taken without disturbing the growth can help.',
      "Ask for a written scope that explains which materials will be cleaned, which will be removed, and how the work area will be separated from the rest of the home. EPA guidance says a small mold area of less than about 10 square feet can in many cases be handled by the homeowner, while larger areas generally call for more extensive precautions. People with health concerns should talk with a medical professional. Do not mix bleach with ammonia or other cleaners. After the work, ask how to confirm the area is dry and what maintenance will help prevent the moisture from returning.",
    ],
    faq: {
      question: "Do I need to test for mold before removing it in Keithville?",
      answer:
        "If mold is visible, testing is usually unnecessary to begin addressing it. The priority is to remove the growth safely and correct the moisture source.",
    },
  },
  "/services/water-damage-restoration/stonewall": {
    h1: "Mold Removal & Water Damage Restoration in Stonewall, LA",
    heading: "Planning Mold Cleanup and Repairs in a Stonewall Home",
    paragraphs: [
      "If you find mold after returning to a Stonewall home, or discover it while clearing out a room, pause before starting a larger renovation. Decide first whether anyone needs to avoid the area and whether water is still entering. Keep children and pets away from the affected space, and avoid sanding, tearing out, or running fans directly across moldy material, which can spread particles.",
      "Make a list of the rooms and belongings involved. Porous items such as soaked carpet padding, upholstered furniture, and drywall may be difficult or impossible to clean fully, while hard, nonporous surfaces can often be cleaned and dried. Ask the contractor to identify which approach applies to each item.",
      "When comparing estimates, check whether the price includes fixing the underlying leak. Mold removal, plumbing repair, and replacement of removed drywall are often separate jobs. Confirm who will do each one and in what order. Ask what conditions must be met before new insulation, drywall, or paint is installed, and whether there will be a final inspection.",
      "Homes in and around Stonewall may fall under different local rules depending on whether the property is inside town limits or in unincorporated DeSoto Parish. If reconstruction requires permits, ask the contractor to confirm the correct office before work starts.",
    ],
    faq: {
      question: "Can I paint over mold in my Stonewall home?",
      answer:
        "No. Painting over mold does not remove it or fix the moisture problem. Clean or remove the affected material and correct the moisture source before repainting.",
    },
  },
  "/services/plumbing/bossier-city": {
    h1: "Water Heater Installation & Plumbing in Bossier City, LA",
    heading: "Choosing a Replacement Water Heater in Bossier City",
    paragraphs: [
      "If a Bossier City water heater is leaking from the tank itself, replacement is usually necessary; a leak at a valve or connection may be repairable. Stop and avoid touching the unit if water is near electrical components. If it is safe, follow the manufacturer's instructions for shutting off the water and the power or gas supply.",
      "Before requesting installation quotes, take a photo of the rating label. It usually shows whether the unit uses gas or electricity and gives the model and capacity. Note where the heater sits, such as a garage, utility closet, or attic, and whether there is a drain pan underneath.",
      "Ask whether a tankless replacement would require changes to gas piping, electrical service, or venting. These changes can make switching types more involved than replacing a tank with a similar tank. For either option, compare the installation scope: shutoff valves, drain pan, relief-valve discharge piping, permits, and haul-away of the old unit.",
      "Household size and the times when several people use hot water also affect the choice. Mention recent changes, such as an added bathroom. If the property is a rental near Barksdale Air Force Base or elsewhere in Bossier City, arrange access with the tenant and confirm who approves the work.",
    ],
    faq: {
      question: "Can I switch from a tank to a tankless water heater in Bossier City?",
      answer:
        "Often yes, but the installer needs to check gas or electrical capacity, venting, plumbing connections, and permit requirements. Ask for those changes to be listed separately in the estimate.",
    },
  },
  "/services/fencing-concrete/shreveport": {
    h1: "Fencing Company & Concrete Services in Shreveport, LA",
    heading: "Preparing a Shreveport Yard for a Fence or Concrete Project",
    paragraphs: [
      "A clear project sketch helps a fencing company in Shreveport prepare a useful estimate. Mark the approximate length of each side, the preferred material and height, and where gates should open. If you need access for a mower, trailer, or future construction equipment, include a wider gate in the original plan rather than adding one later.",
      "Confirm property boundaries before installation. An existing fence line, a row of trees, or the edge of a mowed lawn is not necessarily the legal boundary. Check any survey you have, and read subdivision or homeowners association rules for restrictions on materials and height. Ask the contractor to check requirements with the City of Shreveport.",
      "Contact Louisiana 811 before digging so participating utility companies can mark underground lines. Private lines, such as irrigation pipes or wiring to a shed, may need a separate locate.",
      "If the same project includes a patio, walkway, or driveway, discuss how the new concrete will drain. Water should not be directed toward the house or onto a neighboring property. Ask how the contractor will prepare the base, place joints, and handle removal of old concrete. Follow the installer's instructions on when people and vehicles can use the new surface, especially if rain is in the forecast.",
    ],
    faq: {
      question: "Who is responsible for locating utilities before fence installation in Shreveport?",
      answer:
        "Agree on this with the contractor before work begins. Louisiana 811 requests cover participating utilities; privately owned lines such as irrigation may need to be located separately.",
    },
  },
  "/services/tree-removal/benton": {
    h1: "Benton Tree Service for Removal, Trimming & Storm Cleanup",
    heading: "Comparing Benton Tree Service Estimates",
    paragraphs: [
      "When requesting quotes for a tree in Benton, send photos from a safe distance showing the whole tree and its surroundings. Include nearby houses, fences, sheds, driveways, and overhead lines in the description. A tree in an open part of a large lot can require very different equipment from a similar tree beside a house.",
      "Ask each Benton tree service whether pruning or removing only a damaged limb is a reasonable alternative to taking down the whole tree. If you want an assessment of the tree's health, ask whether an ISA-certified arborist will inspect it.",
      "Read the cleanup terms carefully. One estimate may include removing all branches and logs, while another leaves cut firewood or wood chips on the property. Stump grinding is often priced separately; ask how deep the stump will be ground and whether the hole will be filled. Also ask how the crew will protect the lawn, irrigation lines, and driveway, and who repairs damage if it occurs.",
      "Request proof of liability insurance and workers' compensation coverage. If branches are touching or close to power lines, stay away and contact the electric utility or a tree service qualified to work near those lines. For a tree near the property line, confirm where the trunk stands before authorizing removal.",
    ],
    faq: {
      question: "Does Benton tree removal include the stump?",
      answer:
        "Not always. Ask whether stump grinding, hauling away debris, and filling the remaining hole are included, and compare estimates that include the same cleanup work.",
    },
  },
};

export const HOME_CITY_ANCHORS: Record<string, string> = {
  "hvac/shreveport": "HVAC repair in Shreveport",
  "construction-remodeling/shreveport": "residential general contractors in Shreveport",
  "water-damage-restoration/bossier-city": "water damage restoration in Bossier City",
  "hvac/bossier-city": "HVAC repair in Bossier City",
  "plumbing/bossier-city": "water heater installation in Bossier City",
  "fencing-concrete/shreveport": "fencing companies in Shreveport",
};

export const RANKING_LINKS: Record<string, RankingLink[]> = {
  "/guides/hvac-humidity-season": [
    { href: "/services/hvac/shreveport", anchor: "Shreveport HVAC repair and replacement quotes" },
    { href: "/services/hvac/bossier-city", anchor: "Bossier City AC and heat pump repair" },
  ],
  "/services/electrical/shreveport": [
    { href: "/services/hvac/shreveport", anchor: "heating and air conditioning help in Shreveport" },
  ],
  "/services/water-damage-restoration/shreveport": [
    { href: "/services/hvac/shreveport", anchor: "Shreveport HVAC systems and condensate problems" },
  ],
  "/guides/nwla-remodel-costs": [
    {
      href: "/services/construction-remodeling/shreveport",
      anchor: "Shreveport residential remodeling contractors",
    },
  ],
  "/guides/electrical-older-homes": [
    {
      href: "/services/construction-remodeling/shreveport",
      anchor: "remodeling contractors for older Shreveport homes",
    },
  ],
  "/services/fencing-concrete/shreveport": [
    {
      href: "/services/construction-remodeling/shreveport",
      anchor: "home renovation contractors in Shreveport",
    },
  ],
  "/guides/water-mold-storm-restoration": [
    {
      href: "/services/water-damage-restoration/bossier-city",
      anchor: "Bossier City water damage restoration",
    },
    {
      href: "/services/water-damage-restoration/keithville",
      anchor: "mold removal for Keithville homes",
    },
  ],
  "/services/roofing/bossier-city": [
    {
      href: "/services/water-damage-restoration/bossier-city",
      anchor: "repair water damage from Bossier City roof leaks",
    },
    { href: "/services/hvac/bossier-city", anchor: "HVAC help for Bossier City homes" },
  ],
  "/services/plumbing/bossier-city": [
    {
      href: "/services/water-damage-restoration/bossier-city",
      anchor: "drying and cleanup after a Bossier City plumbing leak",
    },
  ],
  "/services/electrical/bossier-city": [
    { href: "/services/hvac/bossier-city", anchor: "Bossier City heating and cooling repair" },
  ],
  "/guides/roofing-storm-wind": [
    {
      href: "/services/water-damage-restoration/shreveport",
      anchor: "Shreveport storm damage restoration",
    },
  ],
  "/guides/tree-removal-storm-cleanup": [
    {
      href: "/services/water-damage-restoration/shreveport",
      anchor: "water damage cleanup after Shreveport tree damage",
    },
    {
      href: "/services/tree-removal/benton",
      anchor: "Benton tree service for removal and cleanup",
    },
  ],
  "/services/roofing/shreveport": [
    {
      href: "/services/water-damage-restoration/shreveport",
      anchor: "Shreveport water and storm restoration",
    },
  ],
  "/services/tree-removal/shreveport": [
    {
      href: "/services/water-damage-restoration/shreveport",
      anchor: "restore a Shreveport home after storm damage",
    },
    {
      href: "/services/fencing-concrete/shreveport",
      anchor: "Shreveport fencing after tree clearing",
    },
  ],
  "/services/plumbing/keithville": [
    {
      href: "/services/water-damage-restoration/keithville",
      anchor: "mold removal in Keithville, LA",
    },
  ],
  "/services/roofing/keithville": [
    {
      href: "/services/water-damage-restoration/keithville",
      anchor: "Keithville mold cleanup after roof leaks",
    },
  ],
  "/services/hvac/keithville": [
    {
      href: "/services/water-damage-restoration/keithville",
      anchor: "Keithville moisture and mold cleanup",
    },
  ],
  "/services/plumbing/stonewall": [
    {
      href: "/services/water-damage-restoration/stonewall",
      anchor: "mold removal in Stonewall, LA",
    },
  ],
  "/services/roofing/stonewall": [
    {
      href: "/services/water-damage-restoration/stonewall",
      anchor: "Stonewall mold cleanup after leaks",
    },
  ],
  "/guides/plumbing-clay-and-freeze": [
    {
      href: "/services/water-damage-restoration/stonewall",
      anchor: "Stonewall cleanup after frozen or leaking pipes",
    },
    {
      href: "/services/plumbing/bossier-city",
      anchor: "Bossier City plumbers and water heater repair",
    },
  ],
  "/services/construction-remodeling/stonewall": [
    {
      href: "/services/water-damage-restoration/stonewall",
      anchor: "Stonewall mold removal before remodeling",
    },
  ],
  "/services/water-damage-restoration/bossier-city": [
    {
      href: "/services/plumbing/bossier-city",
      anchor: "Bossier City plumber for leaking water heaters",
    },
  ],
  "/services/construction-remodeling/bossier-city": [
    {
      href: "/services/plumbing/bossier-city",
      anchor: "plumbing work for Bossier City renovations",
    },
  ],
  "/guides/fencing-concrete-clay": [
    {
      href: "/services/fencing-concrete/shreveport",
      anchor: "Shreveport fence installation and concrete work",
    },
  ],
  "/services/construction-remodeling/shreveport": [
    {
      href: "/services/fencing-concrete/shreveport",
      anchor: "fence and patio contractors in Shreveport",
    },
  ],
  "/services/roofing/benton": [
    { href: "/services/tree-removal/benton", anchor: "remove Benton trees overhanging a roof" },
  ],
  "/services/fencing-concrete/benton": [
    {
      href: "/services/tree-removal/benton",
      anchor: "Benton tree removal before fence installation",
    },
  ],
  "/services/electrical/benton": [
    { href: "/services/tree-removal/benton", anchor: "tree service near Benton homes" },
  ],
};

export function getRankingPage(path: string) {
  return RANKING_PAGES[path] ?? null;
}

export function getRankingLinks(path: string) {
  return RANKING_LINKS[path] ?? [];
}
