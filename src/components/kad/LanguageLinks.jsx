import Link from 'next/link';
import { languages, localPath, translator } from './languages';

export default function LanguageLinks({ lang, path, target }) {
  return (
    <div className="kd-languages" role="group" aria-label={translator(lang)('Bahasa')}>
      {Object.entries(languages).map(([code, label]) => (
        <Link key={code} href={localPath(path, code)} scroll={false} target={target}
          lang={code} hrefLang={code} aria-current={lang === code ? 'page' : undefined}>
          {label}
        </Link>
      ))}
    </div>
  );
}
