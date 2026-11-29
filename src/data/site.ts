export type ProjectVisual = 'modules' | 'signals' | 'cuecircle';

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  technologies: string[];
  visual: ProjectVisual;
  image?: { src: string; alt: string; caption: string; sourceHref?: string };
  link?: { href: string; label: string };
  details: {
    challenge: string;
    approach: string;
    outcome: string;
  };
};

// Add another object to `projects` and the project selector will update automatically.
export const site = {
  name: 'Joseph Choi',
  discipline: 'Embedded and hardware engineer',
  introduction:
    'I build FPGA systems and apps, from a RISC-V processor tested on hardware to a shared space for family check-ins.',
  about:
    'I’m Joseph Choi, an embedded and hardware engineer. I’ve built and tested a matrix–vector accelerator and a RISC-V processor on FPGA hardware. I also built CueCircle, a family app that combines messaging, location sharing, and habit cues.',
  email: '',
};

const projectImages = `${import.meta.env.BASE_URL}images/`;

export const projects: Project[] = [
  {
    id: 'matrix-vector-accelerator',
    category: 'FPGA accelerator',
    title: 'Matrix–vector accelerator',
    summary:
      'Built a matrix–vector multiplication accelerator for the Kria KV260 FPGA board. I implemented its control signals and accumulator, then tested the design on the physical board.',
    technologies: ['AMD Kria KV260', 'Control logic', 'Accumulator'],
    visual: 'modules',
    image: {
      src: `${projectImages}mvm-reference-architecture.png`,
      alt: 'Reference architecture diagram showing vector and matrix memories feeding dot-product units and accumulators.',
      caption: 'Reference architecture from the supplied technical manual',
    },
    details: {
      challenge: 'Compute matrix–vector products in dedicated FPGA hardware.',
      approach: 'Implemented the control signals and accumulator for the accelerator.',
      outcome: 'Tested the completed design on a Kria KV260 FPGA board.',
    },
  },
  {
    id: 'risc-v-processor',
    category: 'Processor architecture',
    title: 'RISC-V processor',
    summary:
      'Built a five-stage RISC-V processor with fetch, decode, execute, memory, and writeback stages, and tested it on FPGA hardware.',
    technologies: ['RISC-V', 'FPGA', 'Five-stage pipeline', 'Hardware testing'],
    visual: 'signals',
    image: {
      src: `${projectImages}risc-pipeline.svg`,
      alt: 'Illustrative five-stage instruction pipeline showing IF, ID, EX, MEM, and WB across clock cycles; this is not a schematic of Joseph’s processor.',
      caption: 'Illustrative pipeline diagram by Inductiveload, public domain',
      sourceHref: 'https://commons.wikimedia.org/wiki/File:5_Stage_Pipeline.svg',
    },
    details: {
      challenge: 'Coordinate instruction execution across five processor stages.',
      approach: 'Implemented fetch, decode, execute, memory, and writeback.',
      outcome: 'Tested the processor on FPGA hardware.',
    },
  },
  {
    id: 'cuecircle',
    category: 'Mobile and web app',
    title: 'CueCircle',
    summary:
      'A family app that combines chat, optional location and battery sharing, and habit cues in one place.',
    technologies: ['Expo', 'React Native', 'TypeScript', 'Cloudflare Workers'],
    visual: 'cuecircle',
    link: { href: 'https://github.com/joseph27choi/cuecircle', label: 'View source on GitHub' },
    details: {
      challenge: 'Give a small family one place to check in, share updates, and use everyday moments as reminders for habits.',
      approach: 'Built an Expo app and a browser version that connect to the same family API. The feed combines messages with phone pickup and movement cues.',
      outcome: 'Family members can chat from the app or browser and choose when to share their location. The browser can log pickup cues manually.',
    },
  },
];
