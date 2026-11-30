export interface AssetSlot {
  src: string;
  altKey: string;
  width: number;
  height: number;
  aspectRatio: string;
}

export const assets = {
  hero: {
    bg: {
      src: './images/hero-bg.jpg',
      altKey: 'heroBgAlt',
      width: 2400,
      height: 1350,
      aspectRatio: '16:9'
    },
    cutout: {
      src: './images/hero-cutout.png',
      altKey: 'heroCutoutAlt',
      width: 1000,
      height: 800,
      aspectRatio: '5:4'
    }
  },
  about: {
    portrait: {
      src: './images/about-portrait.jpg',
      altKey: 'aboutPortraitAlt',
      width: 1200,
      height: 1500,
      aspectRatio: '4:5'
    }
  },
  projects: {
    basoeki: {
      cover: {
        src: './images/project-basoeki-cover.jpg',
        altKey: 'basoekiCoverAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      },
      detail: {
        src: './images/project-basoeki-detail.jpg',
        altKey: 'basoekiDetailAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      }
    },
    stooday: {
      cover: {
        src: './images/project-stooday-cover.jpg',
        altKey: 'stoodayCoverAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      },
      detail: {
        src: './images/project-stooday-detail.jpg',
        altKey: 'stoodayDetailAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      }
    },
    parenthink: {
      cover: {
        src: './images/project-parenthink-cover.jpg',
        altKey: 'parenthinkCoverAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      },
      detail: {
        src: './images/project-parenthink-detail.jpg',
        altKey: 'parenthinkDetailAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      }
    },
    indosat: {
      cover: {
        src: './images/project-indosat-cover.jpg',
        altKey: 'indosatCoverAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      },
      detail: {
        src: './images/project-indosat-detail.jpg',
        altKey: 'indosatDetailAlt',
        width: 1600,
        height: 1000,
        aspectRatio: '16:10'
      }
    }
  },
  organization: {
    puloJahe: {
      src: './images/org-pulo-jahe.jpg',
      altKey: 'orgPuloJaheAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    },
    abdimas: {
      src: './images/org-abdimas.jpg',
      altKey: 'orgAbdimasAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    },
    hutRi: {
      src: './images/org-hut-ri.jpg',
      altKey: 'orgHutRiAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    }
  },
  coursework: {
    pjbl1: {
      src: './images/coursework-pjbl-1.jpg',
      altKey: 'pjbl1Alt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    },
    pjbl2: {
      src: './images/coursework-pjbl-2.jpg',
      altKey: 'pjbl2Alt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    }
  },
  certifications: {
    excel: {
      src: './images/cert-excel.jpg',
      altKey: 'certExcelAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    },
    ibmData: {
      src: './images/cert-ibm-data.jpg',
      altKey: 'certIbmDataAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    },
    ibmTableau: {
      src: './images/cert-ibm-tableau.jpg',
      altKey: 'certIbmTableauAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    },
    ibmGranite: {
      src: './images/cert-ibm-granite.jpg',
      altKey: 'certIbmGraniteAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    },
    canva: {
      src: './images/cert-canva.jpg',
      altKey: 'certCanvaAlt',
      width: 1200,
      height: 900,
      aspectRatio: '4:3'
    }
  },
  seo: {
    og: {
      src: './images/og-image.jpg',
      altKey: 'ogImageAlt',
      width: 1200,
      height: 630,
      aspectRatio: '1.91:1'
    }
  }
};
