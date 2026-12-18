import yaml from 'js-yaml';
import ruRaw from './locales/ru.yml?raw';
import enRaw from './locales/en.yml?raw';

// Весь текст интерфейса живёт в этих YAML-файлах.
export const translations = {
  ru: yaml.load(ruRaw),
  en: yaml.load(enRaw),
};

export const LANGUAGES = ['ru', 'en'];
export const DEFAULT_LANGUAGE = 'ru';
