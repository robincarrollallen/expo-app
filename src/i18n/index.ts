import { en } from './locales/en';
import { zhCN } from './locales/zh-CN';
import type { Messages } from './messages';

export const locales = {
  en: { label: 'English', messages: en },
  'zh-CN': { label: '简体中文', messages: zhCN },
} satisfies Record<string, { label: string; messages: Messages }>;

export type Language = keyof typeof locales;

export const languages = Object.keys(locales) as Language[];
