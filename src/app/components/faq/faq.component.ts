import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss'],
})
export class FaqComponent implements OnInit {
  panelOpenState = false;

  faqGroups = [
    {
      category: 'Adoption Process',
      items: [
        {
          q: 'How do I search for a pet on littlePaws?',
          a: 'Sign in and visit the Adopt page. Start by filtering between Dogs and Cats, then narrow results using keyword tags such as your locality (e.g., Kothrud, Kharadi), coat color, age, or vaccination status (e.g., vaccinated, spayed). Tag search is actively improving, so try shorter single-word terms for best results.',
        },
        {
          q: 'Are there any charges for adoption?',
          a: 'No. littlePaws is a completely free community adoption platform. Neither browsing nor connecting with pet guardians costs anything. Beware of anyone requesting advance transport fees or deposits before an in-person meeting.',
        },
        {
          q: 'How long does the adoption process usually take?',
          a: 'Most adoptions wrap up within 1–3 days depending on meet-up scheduling and readiness checks. We encourage taking time to visit the pet, discuss habits and medical records, and make sure everyone in your household is prepared.',
        },
        {
          q: 'Can I request a particular breed?',
          a: 'You may search by breed if the guardian listed it in the tags, though we warmly encourage adopting Indie (Indian Pariah) and mixed-breed companions as well. They are naturally resilient, low-maintenance, well adapted to the local climate, and wonderfully loyal.',
        },
      ],
    },
    {
      category: 'Fostering & Home Preparation',
      items: [
        {
          q: 'Why should I consider fostering a pet?',
          a: 'Fostering gives rescued animals a calm, loving bridge between the street or shelter and a permanent home. It helps socialize shy pets, frees up rescue space for urgent cases, and lets you experience pet companionship firsthand before committing long-term.',
        },
        {
          q: 'What are the responsibilities of a foster parent?',
          a: 'Fosters provide regular nutritious meals, fresh water, safe shelter, daily exercise, basic grooming, gentle training, and patient socialization. Because rescued animals may have experienced stress, expect a short adjustment period—often summarized by the 3-3-3 rule (3 days to decompress, 3 weeks to learn routine, 3 months to feel fully at home).',
        },
        {
          q: 'What if I need to travel while fostering or after adopting?',
          a: 'Plan ahead with trusted friends, verified local boarding homes, or fellow foster volunteers in your city. For fostered pets, coordinate with the original rescuer early—temporary boarding options may carry modest daily care fees.',
        },
        {
          q: 'How do I get started as a foster volunteer?',
          a: 'Create a free account on littlePaws, review our Pet Care & Vaccine guide, and contact local rescuers listed in the Adopt section or message us via the Contact page with your location and availability.',
        },
      ],
    },
    {
      category: 'Health, Safety & Post-Adoption',
      items: [
        {
          q: 'What medical documents should I ask for during handover?',
          a: 'Always request the pet’s vaccination booklet (especially Rabies and core vaccines), recent deworming dates, spay/neuter certificate (if completed), known allergies, current diet, and the name of the attending veterinarian.',
        },
        {
          q: 'What should I do during the first week at home?',
          a: 'Set up a quiet corner with bedding and water before arrival, keep the existing food brand to avoid stomach upset, limit noisy visitors, pet-proof balconies and electrical cords, and schedule a routine vet wellness check within the first 7 days.',
        },
        {
          q: 'What if it does not work out with my new pet?',
          a: 'Give your pet patient adjustment time and speak with a trainer or veterinarian if challenges arise. Before adopting, always confirm return-to-foster support with the current guardian so the animal never ends up back on the street if circumstances genuinely change.',
        },
        {
          q: 'How do I list a rescued pet for adoption?',
          a: 'Once logged in, open Put for Adoption from the top navigation bar. Upload clear daylight photos, add accurate age, vaccination, location, and temperament details, and share honest care notes so you attract the right long-term family.',
        },
      ],
    },
  ];

  sources = [
    {
      name: 'Animal Welfare Board of India (AWBI)',
      desc: 'Official statutory advisory guidelines on animal welfare, humane care, and community dogs in India.',
      url: 'https://awbi.gov.in/',
    },
    {
      name: 'Blue Cross of India',
      desc: 'Established Indian animal welfare charity offering rescue, sterilization (ABC), and adoption resources.',
      url: 'https://bluecrossofindia.org/',
    },
    {
      name: 'WSAVA Global Guidelines',
      desc: 'Evidence-based international veterinary guidance for vaccination, nutrition, and preventive pet care.',
      url: 'https://wsava.org/global-guidelines/',
    },
    {
      name: 'World Animal Protection',
      desc: 'Global research and best practices on companion-animal wellbeing and responsible pet ownership.',
      url: 'https://www.worldanimalprotection.org/',
    },
  ];

  constructor() {}

  ngOnInit(): void {}
}
