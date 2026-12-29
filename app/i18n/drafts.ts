import type { LocalizationSchema } from './schema';
import es419 from './i18n_es-419';
import ptBR from './i18n_pt-BR';
import tr from './i18n_tr';
import zhHans from './i18n_zh-Hans';
import id from './i18n_id';
import ar from './i18n_ar';
import ja from './i18n_ja';
import ko from './i18n_ko';
import th from './i18n_th';
import vi from './i18n_vi';
import zhHant from './i18n_zh-Hant';
import fa from './i18n_fa';
import hi from './i18n_hi';
import he from './i18n_he';
import pl from './i18n_pl';
import uzLatn from './i18n_uz-Latn';
import fil from './i18n_fil';
import hy from './i18n_hy';
import kk from './i18n_kk';
import bn from './i18n_bn';
import ur from './i18n_ur';
import azLatn from './i18n_az-Latn';
import ky from './i18n_ky';
import ka from './i18n_ka';

type Draft<T> = { [K in keyof T]?: T[K] extends string ? string : Draft<T[K]> };
export type DraftSchema = Draft<LocalizationSchema> & { lang: string };

export const draftResources = {
  'es-419': { translation: es419 },
  'pt-BR': { translation: ptBR },
  tr: { translation: tr },
  'zh-Hans': { translation: zhHans },
  id: { translation: id },
  ar: { translation: ar },
  ja: { translation: ja },
  ko: { translation: ko },
  th: { translation: th },
  vi: { translation: vi },
  'zh-Hant': { translation: zhHant },
  fa: { translation: fa },
  hi: { translation: hi },
  he: { translation: he },
  pl: { translation: pl },
  'uz-Latn': { translation: uzLatn },
  fil: { translation: fil },
  hy: { translation: hy },
  kk: { translation: kk },
  bn: { translation: bn },
  ur: { translation: ur },
  'az-Latn': { translation: azLatn },
  ky: { translation: ky },
  ka: { translation: ka },
};
