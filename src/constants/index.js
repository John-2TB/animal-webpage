// Mammals info
const mammals = [
  `A mammal (from Latin mamma 'breast') is a vertebrate animal of the class Mammalia. Mammals are characterized by the presence of milk-producing mammary glands for feeding their young, a broad neocortex region of the brain, fur or hair, and three middle ear bones. These characteristics distinguish them from reptiles and birds, from which their ancestors diverged in the Carboniferous period over 300 million years ago. Around 6,640 extant species of mammals have been described and divided into 27 orders. The study of mammals is called mammalogy.`,

  `The largest orders of mammals, by number of species, are the rodents, bats, and eulipotyphlans (including hedgehogs, moles and shrews). The next three are the primates (including humans, monkeys and lemurs), the even-toed ungulates (including pigs, bovids and whales), and the Carnivora (including cats, dogs, and seals).`,

  `The evolution of the class Mammalia has produced tremendous diversity in form and habit. Living kinds range in size from a bat weighing less than a gram and tiny shrews weighing but a few grams to the largest animal that has ever lived, the blue whale, which reaches a length of more than 30 metres (100 feet) and a weight of 180 metric tons (nearly 200 short [U.S.] tons). Every major habitat has been exploited by mammals that swim, fly, run, burrow, glide, or climb.`,

  `There are more than 6,800 species of living mammals, arranged in about 125 families and as many as 27–29 orders (familial and ordinal groupings sometimes vary among authorities). The rodents (order Rodentia) are the most numerous of existing mammals, in both number of species and number of individuals, and are one of the most diverse of living lineages. In contrast, the order Tubulidentata is represented by a single living species, the aardvark. The Uranotheria (elephants and their kin) and Perissodactyla (horses, rhinoceroses, and their kin) are examples of orders in which far greater diversity occurred in the late Paleogene and Neogene periods (about 30 million to about 3 million years ago) than today.`,
];

const mammalsFact = [
  {
    name: 'Monotremes lay eggs:',
    content: 'The platypus and echidna are the only mammals that lay eggs instead of giving live birth.'
  },

  {
    name: 'Voluntary breathers:',
    content: 'Whales and dolphins must consciously choose to breathe, sleeping with only half their brain at a time.'
  },

  {
    name: 'No teats:',
    content: 'Platypuses secrete milk through specialized pores in their skin for babies to lap up from their fur.'
  },

  {
    name: 'Seasonal eye shifts:',
    content: 'Reindeer eyes change from gold in summer to deep blue in winter to maximize arctic light capture.'
  },

  {
    name: 'Cube waste:',
    content: 'Wombats produce cubic droppings to keep territorial markers from rolling off rocks or slopes.'
  },

  {
    name: 'Short sleep:',
    content: 'Giraffes sleep for only about 30 minutes a day, often taking tiny naps that last just a few seconds.'
  },

  {
    name: 'Name Calling:',
    content: 'Dolphins give each other unique names using special whistles that friends and family use to call them.'
  },

];

const mammalImage = [
  {
    src: '/images/zebra-2.jpg',
    name: 'Zebra',
    specificName: 'The Plains Zebra',
    botanicalName: 'Equus quagga',
    fact: 'Possess sharp eyesight, excellent hearing, and zig-zag running speeds up to 40 mph (64 km/h) to escape predators.'
  },
  {
    src: '/images/monkey.jpg',
    name: 'Monkey',
    specificName: 'The Rhesus Macaque',
    botanicalName: 'Macaca mulatta',
    fact: 'They use a complex language of facial expressions, such as a "silent bared-teeth display" to show submission or a "lip-smack" to de-escalate tension and keep peace within their massive social troops.'
  },
  {
    src: '/images/squirrel.jpg',
    name: 'Squirrel',
    specificName: 'Northern palm squirrel',
    botanicalName: 'Funambulus pennantii',
    fact: 'When they sense a predator like a hawk or a snake, they emit a sharp, bird-like screeching chirp while rapidly shaking their tails to warn other nearby squirrels of the imminent danger.'
  },
  {
    src: '/images/gorilla-2.jpg',
    name: 'Gorilla',
    specificName: 'Western lowland gorilla',
    botanicalName: 'Gorilla gorilla gorilla',
    fact: 'Every single night, they construct a completely new sleeping nest out of bent branches and leaves either on the ground or up in the trees, never sleeping in the same bed twice.'
  },
  {
    src: '/images/elephant-2.jpg',
    name: 'Elephant',
    specificName: 'African bush elephant',
    botanicalName: 'Loxodonta africana',
    fact: 'They communicate over distances of several miles using low-frequency rumbles below the range of human hearing, which travel through the ground and are felt by other elephants using the sensitive pads of their feet.'
  },
];

const mammalClass = ['Mammals'];

// Aves info
const aves = [
  `Birds are a group of warm-blooded vertebrate animals constituting the class Aves, characterised by feathers, toothless beaked jaws, the laying of hard-shelled eggs, a high metabolic rate, a four-chambered heart, and a strong yet lightweight skeleton that retains reptile-like characteristics. Birds live worldwide and range in size from the 5.5 cm (2.2 in) bee hummingbird to the 2.8 m (9 ft 2 in) common ostrich. There are over 11,000 living species and they are split into 44 orders. More than half of the world's bird species are passerine or "perching" birds. Nearly all birds have wings whose development varies according to the life style of each species. Wings, which are modified forelimbs, gave birds the ability to fly, although further evolution has led to the loss of flight in some birds, including ratites, penguins, and diverse endemic island species. The only known groups without wings are the extinct moa and elephant birds. Birds are the only extant members of Dinosauria, and are a type of paravian theropods. The digestive and respiratory systems of birds are also uniquely adapted for flight. Some bird species of aquatic environments, particularly seabirds and some waterbirds, have further evolved for swimming. The study of birds is called ornithology.`,

  `Birds evolved from earlier theropods, and thus constitute the only known living dinosaurs. Whilst traditional Linnaean taxonomy placed birds in their own class (owing to their unique morphology and being the only group of animals other than mammals where all its species are warm-blooded), birds are considered reptiles in the modern cladistic sense of the term. Their closest living relatives are the crocodilians, both forming a clade known as archosaurs. Birds are descendants of the primitive avialans (whose members include Archaeopteryx) which first appeared during the Late Jurassic. According to some estimates, modern birds (Neornithes) evolved in the Late Cretaceous or between the Early and Late Cretaceous (100 Ma) and diversified dramatically around the time of the Cretaceous–Paleogene extinction event 66 million years ago, which killed off the pterosaurs and all non-ornithuran dinosaurs.`,

];

const avesFact = [
  {
    name: 'Most birds cannot move their eyeballs:',
    content: 'Their eyes are locked in fixed sockets, requiring them to turn their entire heads to shift their point of view.'
  },

  {
    name: 'Parrots give their newborn chicks unique names:',
    content: 'Parents assign specific signature contact calls to each baby, which the chick uses for the rest of its life.'
  },

  {
    name: 'There are toxic birds that can paralyze you:',
    content: 'The Hooded Pitohui of New Guinea absorbs batrachotoxin from its diet, storing poison in its skin and feathers.'
  },

  {
    name: 'Corvids hold complex "funerals" for their dead:',
    content: 'When a crow finds a dead peer, it alerts others to gather around the body to assess potential threats in the area.'
  },

  {
    name: 'Aves can see colors that are entirely invisible to humans:',
    content: 'Birds have a fourth type of color cone that allows them to process ultraviolet light.'
  },

  {
    name: 'Many birds sleep while actively flying:',
    content: 'Long-distance migrants like swifts shut down half of their brain at a time to rest while staying airborne.'
  },

  {
    name: 'Birds cannot survive or swallow in space:',
    content: ' They lack the throat muscles to push food or water down and rely entirely on gravity to drink.'
  },

];

const avesImage = [
  {
    src: '/images/parrot.jpg',
    name: 'Parrot',
    specificName: 'Macaw',
    botanicalName: 'Ara macao',
    fact: 'Their beaks are so powerful that they can easily crush hard-shelled nuts, and their tongues actually contain a bone inside them to help manipulate food.'
  },
  {
    src: '/images/puffin.jpg',
    name: 'Puffin',
    specificName: 'Atlantic Puffin',
    botanicalName: 'Fratercula arctica',
    fact: 'Often called "sea parrots," their brightly colored, colorful bill grooved plates glow under ultraviolet light.'
  },
  {
    src: '/images/vulture.jpg',
    name: 'Vulture',
    specificName: 'Griffon Vulture',
    botanicalName: 'Gyps fulvus',
    fact: 'They have extremely acidic stomach acid (with a pH close to 1), allowing them to eat decaying carcasses infected with dangerous pathogens like anthrax and botulism without getting sick.'
  },
  {
    src: '/images/humming-bird.jpg',
    name: 'Hummingbird',
    specificName: 'Ruby-throated Hummingbird',
    botanicalName: 'Archilochus colubris',
    fact: 'They are the only hummingbird species known to breed regularly in eastern North America, and their wings flap about 53 times per second on average.'
  },
  {
    src: '/images/ostrich.jpg',
    name: 'Ostrich',
    specificName: 'Common Ostrich',
    botanicalName: 'Struthio camelus',
    fact: 'They are the fastest two-legged land animals on Earth, capable of running in bursts up to 43 mph (70 km/h), with a single stride covering over 10 to 16 feet.'
  },
];

const avesClass = ['Aves'];

// Reptiles info
const reptilia = [
  `Reptiles, as commonly defined, are tetrapod vertebrate animals with an ectothermic metabolism and amniotic development. Reptiles traditionally comprise four orders: Testudines (turtles), Crocodilia (crocodiles, alligators and gharials), Squamata (lizards and snakes) and Rhynchocephalia (tuatara), with about 12,000 extant species listed in the Reptile Database. The study of the traditional reptile orders, customarily in combination with the study of modern amphibians, is called herpetology.`,

  `Reptiles have been subject to several conflicting taxonomic definitions. In classical evolutionary taxonomy, reptiles are gathered together under the class Reptilia (/rɛpˈtɪliə/ rep-TIL-ee-ə), which corresponds to common usage. Modern cladistic taxonomy regards that group as paraphyletic, since genetic and paleontological evidence has determined that birds (class Aves) are the only surviving group of Dinosauria, a major clade of diapsids that are more closely related to crocodilians than to other living reptiles, and thus birds are nested among reptiles (under the clade Archosauria) from a phylogenetic perspective. Many cladistic systems therefore redefine Reptilia as a clade (monophyletic group) including birds, though the precise definition of this clade varies between authors. A similar concept is clade Sauropsida, which refers to all amniotes more closely related to modern reptiles than to mammals.`,

  `Most reptiles have a continuous external covering of epidermal scales. Reptile scales contain a unique type of keratin called beta keratin; the scales and interscalar skin also contain alpha keratin, which is a trait shared with other vertebrates. Keratin is the main component of reptilian scales. Scales may be very small, as in the microscopic tubercular scales of dwarf geckos (Sphaerodactylus), or relatively large, as in the body scales of many groups of lizards and snakes. The largest scales are the scutes covering the shell of a turtle or the plates of a crocodile.`,

];

const reptiliaFact = [
  {
    name: 'Smelling with tongues:',
    content: ': Snakes and lizards catch scent particles in the air with their tongues and touch them to a special organ in the roof of their mouth.'
  },

  {
    name: 'Built-in skeletons:',
    content: 'A tortoise or turtle shell is not a separate house; it is fused directly to their spine and ribs.'
  },

  {
    name: 'Dropping tails:',
    content: 'Many lizards can break off part of their tail to trick a hungry predator and escape, and the tail will grow back later'
  },

  {
    name: 'Temperature-dependent sex:',
    content: 'For many reptiles, the temperature of the soil where the mother lays her eggs decides if the babies will be male or female.'
  },

  {
    name: 'No dislocated jaws:',
    content: 'Snakes do not pop their jaws out of place to eat large prey; their lower jaw has flexible tissue connecting the bones to stretch wide.'
  },

  {
    name: 'Sticky gecko feet:',
    content: 'Geckos walk on smooth walls and ceilings using millions of tiny microscopic hairs on their toes that stick to surfaces.'
  },

  {
    name: 'Slow energy needs:',
    content: ': Because they rely on the sun to warm their bodies instead of making their own internal heat, reptiles need very little food compared to mammals.'
  },

];

const reptiliaImage = [
  {
    src: '/images/crocodile.avif',
    name: 'Crocodile',
    specificName: 'Spectacled Caiman',
    botanicalName: 'Caiman crocodilus',
    fact: 'They get their name from a bony ridge between their eyes that looks like a pair of eyeglasses!'
  },
  {
    src: '/images/lizard.jpg',
    name: 'Green Lizard',
    specificName: 'Emerald Tree Skink',
    botanicalName: 'Lamprolepis smaragdina',
    fact: 'These lizards spend almost their entire lives high up in trees and have special adhesive pads on their feet (similar to geckos) to help them grip smooth leaves and bark.'
  },
  {
    src: '/images/komodo-dragon.jpg',
    name: 'Komodo Dragon',
    specificName: 'Komodo Dragon',
    botanicalName: 'Varanus komodoensis',
    fact: 'They are the largest living species of lizard on Earth, growing up to 10 feet long and weighing over 150 pounds.'
  },
  {
    src: '/images/snake.jpg',
    name: 'Snake',
    specificName: 'Mangrove Snake',
    botanicalName: 'Boiga dendrophila',
    fact: 'Though mildly venomous, they are mostly nocturnal hunters that sleep coiled up on tree branches directly overhanging water during the day.'
  },
  {
    src: '/images/turtle.jpg',
    name: 'Turtle',
    specificName: 'Green Sea Turtle',
    botanicalName: 'Chelonia mydas',
    fact: 'Unlike most other sea turtles, adult Green Sea Turtles are strictly herbivorous, feeding primarily on seagrasses and algae, which gives their internal fat a greenish color!'
  },
];

const reptiliaClass = ['Reptilia'];

// Amphibians info
const amphibians = [
  `Amphibians are ectothermic, anamniotic, four-limbed vertebrate animals that constitute the class Amphibia. In its broadest sense, it is a paraphyletic group encompassing all tetrapods, but excluding the amniotes (tetrapods with an amniotic membrane, such as modern reptiles, birds and mammals). All extant (living) amphibians belong to the monophyletic subclass Lissamphibia, with three living orders: Anura (frogs and toads), Urodela (salamanders), and Gymnophiona (caecilians). Evolved to be mostly semiaquatic, amphibians have adapted to inhabit a wide variety of habitats, with most species living in freshwater, wetland or terrestrial ecosystems (such as riparian woodland, fossorial and even arboreal habitats). Their life cycle typically starts out as aquatic larvae with gills known as tadpoles, but some species have developed behavioural adaptations to bypass this.`,

  `The earliest amphibians evolved in the Devonian period from tetrapodomorph sarcopterygians (lobe-finned fish with articulated limb-like fins) that evolved primitive lungs, which were helpful in adapting to dry land. They diversified and became ecologically dominant during the Carboniferous and Permian periods, but were later displaced in terrestrial environments by early reptiles and basal synapsids (predecessors of mammals). The origin of modern lissamphibians, which first appeared during the Early Triassic, around 250 million years ago, has long been contentious. The most popular hypothesis is that they likely originated from temnospondyls, the most diverse group of prehistoric amphibians, during the Permian period.[6] Another hypothesis is that they emerged from lepospondyls.[7] A fourth group of lissamphibians, the Albanerpetontidae, became extinct around 2 million years ago.`,

  `The number of known amphibian species is approximately 8,000, of which nearly 90% are frogs. The smallest amphibian (and vertebrate) in the world is a frog from New Guinea (Paedophryne amauensis) with a length of just 7.7 mm (0.30 in). The largest living amphibian is the 1.8 m (5 ft 11 in) South China giant salamander (Andrias sligoi), but this is dwarfed by prehistoric temnospondyls such as Mastodonsaurus which could reach up to 6 m (20 ft) in length.[8] The study of amphibians is called batrachology, while the study of both reptiles and amphibians is called herpetology.`,
];

const amphibiansFact = [
  {
    name: 'Double Life Name:',
    content: 'The word amphibian comes from Greek words meaning "double life" because they live both in water and on land.'
  },

  {
    name: 'Skin Breathing:',
    content: 'They can breathe through their thin, moist skin in a process called cutaneous respiration.'
  },

  {
    name: 'No Drinking:',
    content: 'They do not drink water with their mouths; instead, they absorb water directly through their skin.'
  },

  {
    name: 'Body Change:',
    content: 'Most go through metamorphosis, changing completely from a swimming tadpole with gills into an adult with legs.'
  },

  {
    name: 'Limb Rebuilding:',
    content: ' Salamanders and newts can regrow lost legs, tails, and even parts of their heart.'
  },

  {
    name: 'Worm-like Group:',
    content: 'Caecilians are a group of amphibians that have no arms or legs and look like large worms or snakes.'
  },

  {
    name: 'Swallowed Whole:',
    content: 'They do not have true teeth for chewing, so they must swallow their food whole.'
  },

];

const amphibianImage = [
  {
    src: '/images/frog.jpg',
    name: 'Frog',
    specificName: 'Red-eyed Tree Frog',
    botanicalName: 'Agalychnis callidryas',
    fact: 'They use their bright red eyes and colorful flanks as a defense mechanism called startle coloration—when surprised by a predator, opening their huge red eyes suddenly flashes color to temporarily shock and confuse the attacker, giving the frog time to leap away.'
  },
  {
    src: '/images/newt.jpg',
    name: 'Newt',
    specificName: 'Smooth Newt',
    botanicalName: 'Lissotriton vulgaris',
    fact: 'During the breeding season, male smooth newts develop a dramatic, wavy crest running all the way down their backs and tails to attract females, which resorbs back into their bodies once the breeding season ends!'
  },
  {
    src: '/images/caecilian.webp',
    name: 'Caecilian',
    specificName: 'Rio Cauca Caecilian',
    botanicalName: 'Typhlonectes natans',
    fact: 'Although they look like giant earthworms or snakes, caecilians are limbless amphibians. Because they live mostly underground or in murky water, their eyes are covered by skin, making them nearly blind—they rely almost entirely on chemical tentacles near their mouth to "smell" and sense their environment!'
  },
  {
    src: '/images/salamander.jpg',
    name: 'Salamander',
    specificName: 'Fire Salamander',
    botanicalName: 'Salamandra salamandra',
    fact: 'Ancient folklore wrongly believed these salamanders were born from fire because they often hid in decaying logs, and when the wood was thrown onto a campfire, the salamanders would flee from the flames!'
  },
  {
    src: '/images/toad.jpg',
    name: 'Toad',
    specificName: 'Common Toad',
    botanicalName: 'Bufo bufo',
    fact: 'The large bumps behind their eyes (called parotoid glands) produce a foul-tasting toxin called bufotoxin to deter predators like snakes and dogs from swallowing them.'
  },
];

const amphibianClass = ['Amphibian'];

// Pisces info
const pisces = [
  `A fish is an aquatic, anamniotic, gill-bearing vertebrate animal with a tough cranium to protect the brain, but lacking limbs with digits. Fish can be grouped into the more basal jawless fish and the more common jawed fish, the latter including all living cartilaginous and bony fish, as well as the extinct placoderms and acanthodians. In a break from the long tradition of grouping all fish into a single class (Pisces), modern phylogenetics views fish as a paraphyletic group that includes all vertebrates except tetrapods. In English, the plural of "fish" is fish when referring to individuals and fishes when referring to species.`,

  `Most fish are cold-blooded, their body temperature varying with the surrounding water, though some large, active swimmers like the white shark and tuna can maintain a higher core temperature. Many fish can communicate acoustically with each other, such as during courtship displays. The study of fish is known as ichthyology.`,

  `There are over 33,000 extant species of fish, easily the largest group of vertebrates and more than all species of the other traditional classes, namely amphibians, reptiles, birds, and mammals, combined. Most fish belong to the class Actinopterygii, the ray-finned fishes, which accounts for approximately half of all living vertebrates.`,

  `The earliest fish appeared during the Cambrian as small filter feeders; they continued to evolve through the Paleozoic, diversifying into many forms. The earliest fish with dedicated respiratory gills and paired fins, the ostracoderms, had heavy bony plates that served as protective exoskeletons against invertebrate predators. The first fish with jaws, the placoderms, appeared in the Silurian and greatly diversified during the Devonian, the "Age of Fishes".`,
];

const piscesFact = [
  {
    name: 'All-over taste:',
    content: 'Catfish have more than 27,000 taste buds spread across their entire body, letting them taste anything they touch.'
  },

  {
    name: 'Natural antifreeze:',
    content: 'Antarctic icefish live in freezing water because their blood contains special chemicals that stop it from turning to ice.'
  },

  {
    name: 'Only blinking fish:',
    content: ' Sharks are the only fish that can close their eyes and blink.'
  },

  {
    name: 'Face recognition:',
    content: 'Archerfish and other species can learn and recognize individual human faces, especially the people who feed them.'
  },

  {
    name: 'Sand artists:',
    content: 'Male puffer fish make huge, beautiful, six-foot circular patterns in the ocean sand to attract mates.'
  },

  {
    name: 'Hunting on land:',
    content: 'Some catfish and climbing perch can crawl over land using strong fins to find new pools of water.'
  },

  {
    name: 'Tool users:',
    content: 'Certain fish use rocks on the sea floor to smash open clams and eat them.'
  },

];

const piscesImage = [
  {
    src: '/images/gold-fish.jpg',
    name: 'Goldfish',
    specificName: 'Goldfish',
    botanicalName: 'Carassius auratus',
    fact: 'Contrary to the popular myth that goldfish only have a 3-second memory, studies show they can actually remember things for months and can even be trained to recognize trick cues!'
  },
  {
    src: '/images/koi-fish.jpg',
    name: 'Koi Fish',
    specificName: 'Koi',
    botanicalName: 'Cyprinus rubrofuscus',
    fact: 'Koi are incredibly long-lived fish—with good care, they regularly live for 40 to 70 years, and the oldest known koi fish (Hanako) reportedly lived to be 226 years old!'
  },
  {
    src: '/images/sword-fish.jpg',
    name: 'Swordfish',
    specificName: 'Swordfish',
    botanicalName: 'Xiphias gladius',
    fact: 'They have a specialized muscle organ next to their eyes that warms their eyes and brain, allowing them to see clearly while hunting prey in deep, ice-cold water.'
  },
  {
    src: '/images/clown-fish.avif',
    name: 'Clownfish',
    specificName: 'Ocellaris Clownfish',
    botanicalName: 'Amphiprion ocellaris',
    fact: 'All clownfish are born male! The dominant male in a group can change its gender and turn into a female if the breeding female dies.'
  },
  {
    src: '/images/lion-fish.jpg',
    name: 'Lionfish',
    specificName: 'Red Lionfish',
    botanicalName: 'Pterois volitans',
    fact: 'Their long, elegant fins contain venomous spines capable of delivering a painful sting to predators (or unsuspecting humans) who get too close.'
  },
];

const piscesClass = ['Pisces'];

// Insecta info
const insecta = [
  `Insects (from Latin insectum) are invertebrates of the class Insecta. They are the largest group within the arthropod phylum. Insects have an exoskeleton, a three-part body (head, thorax and abdomen), three pairs of jointed legs, compound eyes, and a pair of antennae. Insects are the most diverse group of animals, with more than a million described species; they represent more than half of all animal species.`,

  `The insect nervous system consists of a brain and a ventral nerve cord. Insects breathe air through a system of paired openings along their sides, connected to small tubes that take air directly to the tissues. The blood therefore does not carry oxygen; it is only partly contained in vessels, and some circulates in an open hemocoel. Insect vision is mainly through their compound eyes, with additional small ocelli. Many insects can hear, using tympanal organs. Their sense of smell is via receptors, usually on the antennae and the mouthparts.`,

  `Most insects reproduce by laying eggs. Insect growth is constrained by the inelastic exoskeleton, so development involves a series of molts. The immature stages often differ from the adults in structure, habit, and habitat. Groups that undergo four-stage metamorphosis often have a nearly immobile pupa. Adult insects typically move about by walking and flying; some can swim. Insects are the only invertebrates that can achieve sustained powered flight; insect flight evolved just once. Many insects are at least partly aquatic, and have larvae with gills; in some species, the adults too are aquatic. Some species, such as water striders, can walk on the surface of water. Insects are mostly solitary, but some, such as bees, ants and termites, are social and live in large, well-organized colonies. Others, such as earwigs, provide maternal care, guarding their eggs and young. Insects can communicate with each other in a variety of ways. Male moths can sense the pheromones of female moths over great distances. Other species communicate with sounds: crickets stridulate, or rub their wings together, to attract a mate and repel other males. Lampyrid beetles communicate with light.`,

  `Insects that undergo three-stage metamorphosis lack a pupa, developing through a series of increasingly adult-like nymphal stages. Fossilized insects of enormous size have been found from the Paleozoic era, including giant dragonfly-like insects with wingspans of 55 to 70 cm (22 to 28 in). The most diverse insect groups appear to have coevolved with flowering plants. Humans regard many insects as pests, especially those that damage crops, and attempt to control them using insecticides and other techniques. Others are parasitic, and may act as vectors of diseases. Insect pollinators are essential to the reproduction of many flowering plants and so to their ecosystems. Many insects are ecologically beneficial as predators of pest insects, while a few provide direct economic benefit. Two species in particular are economically important and were domesticated many centuries ago: silkworms for silk and honey bees for honey. Insects are intentionally consumed as food in 80% of the world's nations, by people in roughly 3,000 ethnic groups. Human activities are having serious effects on insect biodiversity.`,
];

const insectaFact = [
  {
    name: 'Butterflies:',
    content: 'Taste their food using tiny sensors on their feet to see if a plant is good for laying eggs.'
  },

  {
    name: 'Ants:',
    content: 'Carry objects weighing up to 50 times their own body weight.'
  },

  {
    name: 'Grasshoppers:',
    content: 'Hear sounds through a special ear-like organ called a tympanum located on their belly.'
  },

  {
    name: 'Fireflies:',
    content: 'Create "cold light" with no heat to talk to each other and find mates in the dark.'
  },

  {
    name: 'Dragonflies:',
    content: 'Fly at speeds up to 35 mph to catch other bugs out of the air.'
  },

  {
    name: 'Fruit Flies:',
    content: ' Produce the longest sperm of any known creature relative to their body size'
  },

  {
    name: 'Houseflies:',
    content: 'Taste things using their feet, which are millions of times more sensitive than a human tongue.'
  },

];

const insectaImage = [
  {
    src: '/images/praying-mantis.jpg',
    name: 'Praying Mantis',
    specificName: 'European Mantis',
    botanicalName: 'Mantis religiosa',
    fact: 'They are the only known insects capable of turning their heads a full 180 degrees to look behind themselves without moving the rest of their body.'
  },
  {
    src: '/images/wasp.jpg',
    name: 'Wasp',
    specificName: 'European Paper Wasp',
    botanicalName: 'Polistes dominula',
    fact: 'They construct their nests by chewing up wood, mixing it with their saliva, and spitting it back out to create a paper-like material!'
  },
  {
    src: '/images/damselfly.jpg',
    name: 'Damselfly',
    specificName: 'Beautiful Demoiselle',
    botanicalName: 'Calopteryx virgo',
    fact: 'Unlike dragonflies (which hold their wings out flat at rest), damselflies hold their wings folded back together along their body when perching.'
  },
  {
    src: '/images/beetle.avif',
    name: 'Beetle',
    specificName: 'Rhinoceros Beetle',
    botanicalName: 'Strategus aloeus',
    fact: 'Male rhinoceros beetles possess massive horns that they use to battle other males for mating rights, and pound-for-pound, they are among the strongest creatures relative to their size on Earth'
  },
  {
    src: '/images/mosquito.jpg',
    name: 'Mosquito',
    specificName: 'Asian Tiger Mosquito',
    botanicalName: 'Aedes albopictus',
    fact: 'Only female mosquitoes bite and consume blood—they need the protein and iron in blood to produce and develop their eggs!'
  },
];

const insectaClass = ['Insecta'];


export {
  mammals, 
  mammalsFact,
  mammalImage,
  mammalClass,
  aves,
  avesFact,
  avesImage,
  avesClass,
  reptilia,
  reptiliaFact,
  reptiliaImage,
  reptiliaClass,
  amphibians,
  amphibiansFact,
  amphibianImage,
  amphibianClass,
  pisces,
  piscesFact,
  piscesImage,
  piscesClass,
  insecta,
  insectaFact,
  insectaImage,
  insectaClass,
};