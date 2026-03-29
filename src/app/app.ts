import { Component, VERSION } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  profile = {
    name: 'Ron Zhu',
    location: 'San Diego, CA',
    company: 'BioInfoRx, Inc.',
    tagline: 'Revolutionizing Research Laboratory Information Management',
    connections: '500+',
    followers: '1K+',
    linkedinUrl: 'https://www.linkedin.com/in/ronzhu/',
    expertise: [
      { icon: '🧬', area: 'Bioinformatics', detail: 'Genomics platforms & single-cell RNA sequencing data analysis' },
      { icon: '🤖', area: 'AI in Life Sciences', detail: 'Drug discovery, oncology & the impact of AI on research' },
      { icon: '🧪', area: 'Biotechnology', detail: 'Gene therapy, synthetic biology & next-gen drug delivery' },
    ],
    highlights: [
      'SDBE Club — Forum Speaker & Organizer',
      'AI & Life Sciences Advocate',
      'Research Lab Information Systems',
    ],
  };
}
