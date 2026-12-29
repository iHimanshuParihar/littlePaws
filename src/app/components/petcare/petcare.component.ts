import { Component } from '@angular/core';

export interface VaccineEntry {
  id: number;
  vaccine: string;
  category: 'Core' | 'Optional';
  primaryPuppy: string;
  primaryAdult: string;
  booster: string;
  Recommndation: string;
}

const DOG_VACCINES: VaccineEntry[] = [
  {
    id: 1,
    vaccine: 'Distemper (CDV)',
    category: 'Core',
    primaryPuppy: '3 doses at 6–8, 10–12, and 14–16 weeks',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: 'At 1 year, then annually or every 3 years',
    Recommndation: 'Highly recommended for all ages. Protects against a severe, often fatal viral illness.',
  },
  {
    id: 2,
    vaccine: 'Adenovirus-2 (CAV-2)',
    category: 'Core',
    primaryPuppy: '3 doses, 2–3–4 months (with DHPPi)',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: 'Annual or triennial per vet advice',
    Recommndation: 'Protects against infectious canine hepatitis and respiratory disease.',
  },
  {
    id: 3,
    vaccine: 'Parvovirus (CPV)',
    category: 'Core',
    primaryPuppy: '3 doses, 6–16 weeks (optional dose at 18–20 wks)',
    primaryAdult: '1–2 doses depending on history',
    booster: 'Annual / per WSAVA titer guidance',
    Recommndation: 'Critical core vaccine. Parvo is highly contagious and spreads easily in puppies.',
  },
  {
    id: 4,
    vaccine: 'Rabies',
    category: 'Core',
    primaryPuppy: 'Single dose at 12–16 weeks of age',
    primaryAdult: '1 dose',
    booster: 'Annual (mandatory in endemic regions like India)',
    Recommndation: 'Legally mandated and 100% preventable. Essential for both pet and community safety.',
  },
  {
    id: 5,
    vaccine: 'Parainfluenza (CPiV)',
    category: 'Optional',
    primaryPuppy: '3 doses, 2–3–4 months',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: 'Annual',
    Recommndation: 'Recommended for dogs visiting parks, groomers, or boarding kennels.',
  },
  {
    id: 6,
    vaccine: 'Leptospirosis',
    category: 'Optional',
    primaryPuppy: '8–9 weeks & 11–12 weeks',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: 'Annual (especially pre-monsoon)',
    Recommndation: 'Strongly advised in humid/monsoon climates; zoonotic bacterial risk from standing water.',
  },
  {
    id: 7,
    vaccine: 'Bordetella bronchiseptica',
    category: 'Optional',
    primaryPuppy: '6–9–12 weeks (intranasal or oral)',
    primaryAdult: '1–2 doses annually',
    booster: 'Annual (every 6–12 mos for kennels)',
    Recommndation: 'Protects against kennel cough in social or boarded dogs.',
  },
  {
    id: 8,
    vaccine: 'Canine Coronavirus (CCV)',
    category: 'Optional',
    primaryPuppy: 'Starts at 6 weeks, every 3 weeks until 12 weeks',
    primaryAdult: '2 doses, 3 weeks apart',
    booster: 'Annual',
    Recommndation: 'Optional; discuss regional prevalence with your veterinarian.',
  },
  {
    id: 9,
    vaccine: 'Lyme Disease (Borrelia)',
    category: 'Optional',
    primaryPuppy: '2 doses at 12 and 15 weeks',
    primaryAdult: '2 doses, 3 weeks apart',
    booster: 'Annual',
    Recommndation: 'Region-specific tick-borne disease protection; pair with monthly tick prevention.',
  },
  {
    id: 10,
    vaccine: 'Giardia',
    category: 'Optional',
    primaryPuppy: '8th and 11th week',
    primaryAdult: 'Consult vet',
    booster: 'Annual',
    Recommndation: 'Optional; clean drinking water and sanitation remain the primary defense.',
  },
];

const CAT_VACCINES: VaccineEntry[] = [
  {
    id: 1,
    vaccine: 'Feline Panleukopenia (Distemper)',
    category: 'Core',
    primaryPuppy: 'From 6–8 weeks, every 3–4 weeks until 16 weeks',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: 'At 1 year, then every 3 years',
    Recommndation: 'Core vaccine. Prevents severe, frequently fatal viral gastroenteritis in kittens.',
  },
  {
    id: 2,
    vaccine: 'Rabies',
    category: 'Core',
    primaryPuppy: 'Single dose from 12 weeks (per label)',
    primaryAdult: 'Single dose with yearly booster',
    booster: 'Annual or every 3 years per local law',
    Recommndation: 'Core vaccine. Rabies is 100% fatal with no cure—essential even for indoor cats.',
  },
  {
    id: 3,
    vaccine: 'Feline Herpesvirus (FHV-1)',
    category: 'Core',
    primaryPuppy: 'From 6–8 weeks, every 3–4 weeks until 16 weeks',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: 'At 1 year, then every 3 years',
    Recommndation: 'Part of FVRCP. Protects against contagious upper respiratory infection.',
  },
  {
    id: 4,
    vaccine: 'Feline Calicivirus (FCV)',
    category: 'Core',
    primaryPuppy: 'From 6–8 weeks, every 3–4 weeks until 16 weeks',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: 'At 1 year, then every 3 years',
    Recommndation: 'Part of FVRCP. Helps prevent oral ulcers, fever, joint pain, and respiratory illness.',
  },
  {
    id: 5,
    vaccine: 'Feline Leukemia Virus (FeLV)',
    category: 'Optional',
    primaryPuppy: 'From 8 weeks, second dose 3–4 weeks later',
    primaryAdult: '2 doses, 3–4 weeks apart',
    booster: '1-year booster; annual for outdoor/at-risk cats',
    Recommndation: 'Test FeLV-negative prior to vaccination. Crucial for outdoor or multi-cat households.',
  },
  {
    id: 6,
    vaccine: 'Bordetella',
    category: 'Optional',
    primaryPuppy: 'As early as 4 weeks (intranasal)',
    primaryAdult: '1 dose annually',
    booster: 'Annual',
    Recommndation: 'Non-core; recommended only for high-density shelters or catteries.',
  },
];

@Component({
  selector: 'app-petcare',
  templateUrl: './petcare.component.html',
  styleUrls: ['./petcare.component.scss'],
})
export class PetcareComponent {
  dataSource = DOG_VACCINES;
  dataSource2 = CAT_VACCINES;
  header = ['id', 'vaccine', 'primaryPuppy', 'primaryAdult', 'booster', 'Recommndation'];

  careGuides = [
    {
      tag: 'Parasite Control',
      title: 'Deworming & Tick Care',
      desc: 'Keep internal and external parasites at bay year-round.',
      points: [
        'Puppies/kittens: every 2 weeks until 12 weeks old.',
        'Ages 3–6 months: once every month.',
        'Adults: every 3 months (adjust for outdoor exposure).',
        'Use vet-approved spot-on or oral tick/flea preventives.',
      ],
    },
    {
      tag: 'Diet & Hydration',
      title: 'Safe Nutrition Basics',
      desc: 'Avoid sudden diet changes during your pet’s first week.',
      points: [
        'Keep fresh, filtered drinking water available 24/7.',
        'Never feed chocolate, grapes, raisins, onions, garlic, or xylitol.',
        'Cats are obligate carnivores—feed taurine-rich cat food.',
        'Transition to new food gradually over 7 days (25% steps).',
      ],
    },
    {
      tag: 'Long-Term Health',
      title: 'Spaying, Neutering & ID',
      desc: 'Responsible care extends lifespans and protects communities.',
      points: [
        'Discuss spay/neuter timing with your vet (often 5–8 months).',
        'Fit a breakaway collar for cats or flat collar with phone tag.',
        'Schedule annual wellness checks and dental inspections.',
        'Consider microchipping for permanent identification.',
      ],
    },
    {
      tag: 'First Week',
      title: 'Home Safety Checklist',
      desc: 'Help your rescued companion decompress comfortably.',
      points: [
        'Secure balconies, terrace railings, and open windows (cat nets).',
        'Store cleaners, medicines, and toxic lilies/plants out of reach.',
        'Keep a calm quiet corner with bedding and familiar scents.',
        'Avoid bath or heavy travel until 24–48 hrs after vaccinations.',
      ],
    },
  ];

  sources = [
    {
      name: 'WSAVA Vaccination Guidelines',
      desc: 'Global consensus standards for core & non-core canine and feline vaccination schedules.',
      url: 'https://wsava.org/global-guidelines/vaccination-guidelines/',
    },
    {
      name: 'AAHA Canine & Feline Guidelines',
      desc: 'American Animal Hospital Association clinical protocols for preventive care and boosters.',
      url: 'https://www.aaha.org/resources/guidelines/',
    },
    {
      name: 'Cornell Feline Health Center',
      desc: 'Evidence-based research covering cat vaccines, FeLV testing, and indoor wellness.',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center',
    },
    {
      name: 'AVMA Pet Care & Safety',
      desc: 'Trusted toxic-food warnings, parasite prevention, and preventive veterinary guidance.',
      url: 'https://www.avma.org/resources-tools/pet-owners/petcare',
    },
    {
      name: 'Animal Welfare Board of India',
      desc: 'National guidelines on Indian rabies vaccination, sterilization, and humane pet keeping.',
      url: 'https://awbi.gov.in/',
    },
  ];
}
