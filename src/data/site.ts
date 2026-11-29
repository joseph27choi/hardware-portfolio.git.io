export type ProjectVisual = 'modules' | 'signals';

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  technologies: string[];
  visual: ProjectVisual;
  image?: { src: string; alt: string; caption: string; sourceHref?: string };
  link?: string;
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
    'I build and test FPGA systems, from dedicated compute hardware to a RISC-V processor.',
  about:
    'I’m Joseph Choi, an embedded and hardware engineer interested in how architecture becomes working hardware. My recent work includes a matrix–vector accelerator on a Kria KV260 board and a RISC-V processor, both tested on physical FPGA hardware.',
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
];
