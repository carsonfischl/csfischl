import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'fr', 'es', 'zh', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'de', 'ko', 'ur', 'fa', 'it', 'tr', 'id', 'vi', 'pl', 'nl'],
 
  // Used when no locale matches
  defaultLocale: 'en'
});