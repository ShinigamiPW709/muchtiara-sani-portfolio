import contentEn from '../data/content.en.json';
import contentId from '../data/content.id.json';
import type { Language, ContentSchema } from '../types/content';

const STORAGE_KEY = 'muchtiara_portfolio_lang';

// Runtime parity check for keys between EN and ID content
function verifyContentParity(objA: Record<string, unknown>, objB: Record<string, unknown>, path = ''): void {
  const keysA = Object.keys(objA);
  const keysB = Object.keys(objB);

  for (const key of keysA) {
    const currentPath = path ? `${path}.${key}` : key;
    if (!Object.prototype.hasOwnProperty.call(objB, key)) {
      console.warn(`[i18n parity warning] Key "${currentPath}" exists in EN but is missing in ID`);
    } else {
      const valA = objA[key];
      const valB = objB[key];
      if (typeof valA === 'object' && valA !== null && !Array.isArray(valA)) {
        verifyContentParity(valA as Record<string, unknown>, valB as Record<string, unknown>, currentPath);
      }
    }
  }

  for (const key of keysB) {
    const currentPath = path ? `${path}.${key}` : key;
    if (!Object.prototype.hasOwnProperty.call(objA, key)) {
      console.warn(`[i18n parity warning] Key "${currentPath}" exists in ID but is missing in EN`);
    }
  }
}

if (import.meta.env?.DEV) {
  verifyContentParity(contentEn as Record<string, unknown>, contentId as Record<string, unknown>);
}

const dictionaries: Record<Language, ContentSchema> = {
  en: contentEn as unknown as ContentSchema,
  id: contentId as unknown as ContentSchema
};

export class I18nManager {
  private currentLang: Language = 'en';
  private listeners: Array<(lang: Language, content: ContentSchema) => void> = [];

  constructor() {
    this.currentLang = this.getStoredLanguage();
    this.applyDocumentMeta();
  }

  private getStoredLanguage(): Language {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'id') {
        return saved;
      }
    } catch (e) {
      console.warn('localStorage read error for language preference:', e);
    }
    return 'en';
  }

  public getLanguage(): Language {
    return this.currentLang;
  }

  public getContent(): ContentSchema {
    return dictionaries[this.currentLang];
  }

  public setLanguage(lang: Language): void {
    if (this.currentLang === lang) return;
    this.currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      console.warn('localStorage write error for language preference:', e);
    }

    this.applyDocumentMeta();
    this.notify();
  }

  public toggleLanguage(): Language {
    const next = this.currentLang === 'en' ? 'id' : 'en';
    this.setLanguage(next);
    return next;
  }

  public subscribe(callback: (lang: Language, content: ContentSchema) => void): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  private notify(): void {
    const content = this.getContent();
    for (const listener of this.listeners) {
      listener(this.currentLang, content);
    }
  }

  private applyDocumentMeta(): void {
    document.documentElement.lang = this.currentLang;
    const content = this.getContent();
    document.title = content.meta.title;

    let descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.name = 'description';
      document.head.appendChild(descMeta);
    }
    descMeta.content = content.meta.description;

    let ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = content.meta.description;

    let ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = content.meta.title;
  }
}

export const i18n = new I18nManager();
