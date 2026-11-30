export type Language = 'en' | 'id';

export interface ContentSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    name: string;
    about: string;
    projects: string;
    experience: string;
    contact: string;
    toggleLangAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    skipLink: string;
  };
  hero: {
    outlineWord: string;
    name: string;
    tagline: string;
    subRole: string;
    ctaLabel: string;
    cvLabel: string;
  };
  marquee: string[];
  about: {
    sectionTitle: string;
    leadText: string;
    highlightTitle: string;
    highlightItems: string[];
    educationTitle: string;
    university: string;
    major: string;
    period: string;
    gpa: string;
    courseworkTitle: string;
    coursework: string[];
    locationTitle: string;
    location: string;
    internshipNote: string;
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: Array<{
      id: string;
      title: string;
      period: string;
      role: string;
      what: string;
      outcome: string;
      tools: string[];
    }>;
    moreCourseworkTitle: string;
    moreCourseworkSubtitle: string;
    moreCoursework: Array<{
      id?: string;
      title: string;
      period: string;
      course: string;
      description: string;
    }>;
  };
  skills: {
    sectionTitle: string;
    sectionSubtitle: string;
    groups: Array<{
      name: string;
      tools: string[];
      items: string[];
    }>;
    workingStyleTitle: string;
    workingStyleItems: string[];
  };
  organization: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: Array<{
      order: string;
      role: string;
      organization: string;
      period: string;
      description: string;
    }>;
  };
  certifications: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: Array<{
      id: string;
      title: string;
      issuer: string;
      period: string;
      badge: string;
      hours: string;
      details: string;
    }>;
  };
  contact: {
    outlineWord: string;
    sectionTitle: string;
    leadText: string;
    emailLabel: string;
    linkedinLabel: string;
    instagramLabel: string;
    locationLabel: string;
    location: string;
    labels: {
      roleTarget: string;
      roleValue: string;
      educationSummary: string;
      focusDisciplines: string;
    };
    copyright: string;
  };
  assetsAlt: Record<string, string>;
}
