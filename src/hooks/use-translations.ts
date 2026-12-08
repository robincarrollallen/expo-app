import { locales } from '@/i18n';
import { useLanguageStore } from '@/stores/modules/language';

export function useTranslations() {
  return useLanguageStore((state) => locales[state.language].messages);
}
