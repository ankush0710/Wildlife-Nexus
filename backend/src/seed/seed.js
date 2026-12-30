import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
import { dbConfig } from '../config/db.config.js';
// import { Wildlife } from '../models/wildlife.model.js';
// import { uploadImage } from '../config/cloudinary.config.js';
import { Program } from '../models/program.model.js';

const programData = [
    {
        "programName": "Project Tiger",
        "country": "India",
        "govermentAgency": "Ministry of Environment, Forest and Climate Change",
        "description": "Project Tiger was launched in 1973 with the aim of conserving Bengal tigers. This program established over 50 tiger reserves across India to safeguard tigers and their natural habitats. Efforts include anti-poaching strategies, habitat restoration, and enhancing the protected areas' management. Additionally, eco-tourism is promoted around tiger reserves to generate funds and engage local communities. The initiative has seen a significant increase in tiger populations in India and has played a vital role in creating a broader conservation model.",
        "objectiveAndGoals": "To stabilize and increase tiger populations, restore degraded habitats, and enhance biodiversity in protected areas while engaging local communities for conservation.",
        "yearLaunched": 1973,
        "currentStatus": "Ongoing, successful",
        "funding": "50000000",
        "duration": "Ongoing",
        "targetSpecies": "Bengal Tiger, Indochinese Tiger"
    },
    {
        "programName": "African Elephant Protection Initiative",
        "country": "Africa (Multiple Countries)",
        "govermentAgency": "African Elephant Fund",
        "description": "The African Elephant Protection Initiative (AEPI) was launched to combat the serious threat of poaching and habitat loss faced by African elephants. The program works in partnership with countries such as Kenya, Tanzania, and South Africa to protect these iconic creatures through stricter law enforcement, community engagement, and monitoring. AEPI also focuses on securing migration corridors and minimizing human-wildlife conflict. Key components of the initiative include anti-poaching patrols and the creation of safe, sustainable habitats for elephants.",
        "objectiveAndGoals": "To protect African elephants from poaching, secure their migration corridors, and ensure the sustainability of their habitats through effective governance and community engagement.",
        "yearLaunched": 2010,
        "currentStatus": "Active, ongoing progress",
        "funding": "30000000",
        "duration": "5 years+",
        "targetSpecies": "African Elephant"
    },
    {
        "programName": "National Endangered Species Act (ESA)",
        "country": "United States",
        "govermentAgency": "U.S. Fish and Wildlife Service",
        "description": "The ESA, enacted in 1973, provides a legal framework for the protection of endangered species and their habitats across the U.S. It mandates recovery plans for species on the endangered and threatened lists, such as the bald eagle and gray wolf. The ESA has been instrumental in the recovery of various species through partnerships between government agencies, conservation organizations, and landowners. It also provides legal safeguards to prevent harmful activities that could jeopardize these species' survival.",
        "objectiveAndGoals": "To prevent the extinction of endangered species, promote species recovery, and safeguard their habitats through federal protections, restoration efforts, and active management.",
        "yearLaunched": 1973,
        "currentStatus": "Ongoing, evolving annually",
        "funding": "20000000",
        "duration": "Ongoing",
        "targetSpecies": "Endangered Species in the U.S."
    },
    {
        "programName": "The Panda Conservation Program",
        "country": "China",
        "govermentAgency": "China Wildlife Conservation Association",
        "description": "China initiated the Giant Panda Conservation Program in 1980 to save the iconic species from extinction. This program focuses on the protection of pandas by preserving and restoring their natural bamboo habitats and establishing breeding programs in captivity. Over 60 panda reserves have been established, which are crucial for ensuring the long-term survival of pandas. The initiative also focuses on reducing human-wildlife conflict, managing eco-tourism sustainably, and educating local communities about conservation practices.",
        "objectiveAndGoals": "To increase panda populations through breeding programs, conserve bamboo forests, and ensure sustainable habitats for pandas.",
        "yearLaunched": 1980,
        "currentStatus": "Successful, increasing population",
        "funding": "45000000",
        "duration": "Ongoing",
        "targetSpecies": "Giant Panda"
    },
    {
        "programName": "Great Barrier Reef Protection Program",
        "country": "Australia",
        "govermentAgency": "Great Barrier Reef Marine Park Authority",
        "description": "Launched in 1994, the Great Barrier Reef Protection Program aims to preserve one of the world’s most biodiverse marine ecosystems. The program focuses on combating threats such as coral bleaching caused by climate change, overfishing, and pollution. It incorporates scientific research, habitat restoration, sustainable fishing practices, and partnerships with local communities to reduce human impact. Moreover, the program includes educational efforts to raise awareness about the importance of coral reefs and marine biodiversity.",
        "objectiveAndGoals": "To protect the Great Barrier Reef's biodiversity, prevent coral bleaching, and restore damaged ecosystems through research and sustainable management practices.",
        "yearLaunched": 1994,
        "currentStatus": "Ongoing, significant successes",
        "funding": "40000000",
        "duration": "Ongoing",
        "targetSpecies": "Marine Life, Coral Reefs"
    },
    {
        "programName": "The Rhino Conservation Project",
        "country": "South Africa",
        "govermentAgency": "South African National Parks (SANParks)",
        "description": "The Rhino Conservation Project was established in 1995 to protect the rapidly declining rhino population in South Africa, primarily focusing on combating poaching for rhino horn. The program includes anti-poaching patrols, advanced surveillance systems, and the creation of safe, controlled breeding areas. It also promotes community engagement by providing education and economic alternatives to local communities. In addition, the program is integral to the broader fight against wildlife trafficking and the illegal wildlife trade in Africa.",
        "objectiveAndGoals": "To prevent rhino poaching, restore habitats, and increase the population of black and white rhinos in South Africa.",
        "yearLaunched": 1995,
        "currentStatus": "Ongoing, with reduced poaching rates",
        "funding": "25000000",
        "duration": "Ongoing",
        "targetSpecies": "Black Rhinoceros, White Rhinoceros"
    },
    {
        "programName": "Amazon Rainforest Protection Program",
        "country": "Brazil, Peru, Colombia",
        "govermentAgency": "Amazon Cooperation Treaty Organization",
        "description": "The Amazon Rainforest Protection Program was created to address the critical issues of deforestation, illegal logging, and habitat destruction in the Amazon. This collaborative initiative spans several South American countries and focuses on preserving the rainforest’s biodiversity. The program works with indigenous communities, promotes sustainable agriculture, and enforces anti-logging laws. It also supports the reforestation of cleared lands and the establishment of protected areas. Ensuring the protection of the Amazon is essential for combating climate change, as it acts as a carbon sink.",
        "objectiveAndGoals": "To preserve biodiversity, reduce deforestation rates, and promote sustainable land-use practices in the Amazon basin.",
        "yearLaunched": 2006,
        "currentStatus": "Ongoing, mixed results",
        "funding": "60000000",
        "duration": "Ongoing",
        "targetSpecies": "Jaguars, Macaws, Sloths, Amphibians"
    },
    {
        "programName": "Marine Protected Areas (MPAs) Initiative",
        "country": "Global (Various Countries)",
        "govermentAgency": "United Nations Environment Programme (UNEP)",
        "description": "The MPA initiative is a global conservation effort aimed at protecting critical marine ecosystems such as coral reefs, deep-sea habitats, and coastal areas. MPAs are established to restrict human activity, such as overfishing and mining, to preserve biodiversity. This initiative works with governments and local communities worldwide to create a network of protected marine zones, supporting species like sea turtles, sharks, and whales. MPAs are proven to promote the recovery of marine populations and improve the resilience of ecosystems.",
        "objectiveAndGoals": "To establish a global network of marine protected areas that ensures the conservation of marine species and ecosystems.",
        "yearLaunched": 1990,
        "currentStatus": "Ongoing, many successful MPAs",
        "funding": "15000000",
        "duration": "Ongoing",
        "targetSpecies": "Marine Species, Coral Reefs"
    },
    {
        "programName": "Snow Leopard Conservation Program",
        "country": "Mongolia, India, China, Bhutan",
        "govermentAgency": "Snow Leopard Trust",
        "description": "The Snow Leopard Conservation Program was launched to protect this elusive and endangered species across its range in the Himalayas. The initiative focuses on reducing human-wildlife conflict, particularly with herders, by developing compensation schemes for livestock losses. It also includes habitat restoration, population monitoring, and anti-poaching measures. The program works closely with local communities to raise awareness about snow leopards and their role in the ecosystem. By establishing safe corridors for these cats, the program aims to ensure long-term survival.",
        "objectiveAndGoals": "To conserve snow leopard populations, reduce human-wildlife conflict, and restore critical habitats across Asia.",
        "yearLaunched": 2008,
        "currentStatus": "Ongoing, positive impact",
        "funding": "10000000",
        "duration": "5 years+",
        "targetSpecies": "Snow Leopard"
    },
    {
        "programName": "Siberian Tiger and Amur Leopard Conservation Program",
        "country": "Russia (Far East)",
        "govermentAgency": "Russian Ministry of Natural Resources",
        "description": "The Siberian Tiger and Amur Leopard Conservation Program, established in 2013, focuses on restoring the habitat of the critically endangered Siberian tiger and the Amur leopard in Russia's Far East. The program includes intensive monitoring using camera traps, satellite tracking, and anti-poaching patrols. It also focuses on community education and collaboration with local governments to ensure the long-term survival of both species. Habitat restoration and reducing human-wildlife conflict are core components of the program.",
        "objectiveAndGoals": "To protect Siberian tigers and Amur leopards through habitat restoration, anti-poaching efforts, and population monitoring.",
        "yearLaunched": 2013,
        "currentStatus": "Ongoing, progress made",
        "funding": "15000000",
        "duration": "10 years",
        "targetSpecies": "Siberian Tiger, Amur Leopard"
    },
    {
        "programName": "The Saiga Antelope Conservation Program",
        "country": "Kazakhstan, Mongolia",
        "govermentAgency": "Convention on Migratory Species (CMS)",
        "description": "The Saiga Antelope Conservation Program was initiated to address the drastic population decline of the saiga antelope. Habitat loss, poaching, and disease have contributed to the species' endangerment. This program includes creating safe migration corridors, anti-poaching measures, and monitoring the species’ population. It also works with local communities to mitigate human-wildlife conflict and ensure the sustainable management of grazing lands. The program has seen success in restoring populations in some areas.",
        "objectiveAndGoals": "To protect the saiga antelope from poaching, restore migration corridors, and improve population monitoring and management practices.",
        "yearLaunched": 2011,
        "currentStatus": "Ongoing, recovery in some areas",
        "funding": "5000000",
        "duration": "Ongoing",
        "targetSpecies": "Saiga Antelope"
    },
    {
        "programName": "Orangutan Habitat Restoration Program",
        "country": "Indonesia, Malaysia",
        "govermentAgency": "Indonesian Ministry of Environment",
        "description": "This program aims to protect orangutans in Indonesia and Malaysia by restoring their natural habitats, primarily focusing on the destruction caused by palm oil plantations and illegal logging. The program supports reforestation, establishing protected areas, and working with local communities to reduce human-orangutan conflict. It also engages with the palm oil industry to promote sustainable practices that benefit orangutans and their habitats. The initiative has contributed to a significant reduction in habitat loss in critical regions.",
        "objectiveAndGoals": "To restore orangutan habitats, reduce human-orangutan conflict, and ensure long-term survival of the species through sustainable land-use practices.",
        "yearLaunched": 2003,
        "currentStatus": "Ongoing, successful in key areas",
        "funding": "20000000",
        "duration": "Ongoing",
        "targetSpecies": "Bornean and Sumatran Orangutans"
    }
]
// const createSlug = (value) => {
//     return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// }

const runSeed = async () => {
    try {
        await dbConfig();

        await Program.insertMany(programData);

        // for (const animal of programData) {
        //     const { id, ...animalData } = animal;

        //     const publicId = createSlug(`${animal.name}-${animal.species}`);

        //     const image = await uploadImage(animal.imageUrl, publicId);

        //     await Wildlife.findOneAndUpdate({
        //         name: animal.name,
        //         species: animal.species
        //     }, {
        //         $set: {
        //             ...animalData,
        //             imageUrl: image.imageUrl,
        //             imagePublicId: image.publicId
        //         }
        //     },
        //         {
        //             upsert: true,
        //             returnDocument: 'after',
        //             runValidators: true,
        //             setDefaultsOnInsert: true,
        //         }
        //     );
        //     console.log(`Seeded: ${animal.name}`);
        // }
        console.log("program data seeding successfully!");

    } catch (error) {
        console.error("Error while seeding", error);
        process.exit = 1;
    } finally {
        await mongoose.connection.close();
    }
}

runSeed();