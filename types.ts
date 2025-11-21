export enum Tag {
  JavaScript = 'JavaScript',
  React = 'React',
  NextJS = 'NextJS',
  CSS = 'CSS',
  Web3 = 'Web3',
  Backend = 'Backend',
  Founder = 'Founder',
  Educator = 'Educator',
  Design = 'Design',
  Performance = 'Performance',
  Mobile = 'Mobile',
  AI = 'AI'
}

export interface Developer {
  id: string;
  name: string;
  handle?: string; // Twitter/X handle inferred or from list
  bio: string;
  tags: Tag[];
  followers: string;
  company?: string;
}

export interface ArchitectureResponse {
  title: string;
  summary: string;
  techStack: {
    frontend: string;
    backend: string;
    database: string;
    devOps: string;
  };
  expertInsights: {
    expertName: string;
    advice: string;
  }[];
  fullMarkdown: string;
}
