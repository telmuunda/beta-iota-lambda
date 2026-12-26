import { usePageText } from '../lib/content';
import { useLang } from '../lib/i18n';
import { useTitle } from '../lib/title';
import { Loading, Prose } from '../components/Prose';

/** Text lives in content/pages/about.md. */
export default function About() {
  const { lang, t } = useLang();
  const text = usePageText('about', lang);
  useTitle(t.about);
  return (
    <>
      <p className="kicker">{t.about}</p>
      {text ? (
        <>
          <h1>{text.title}</h1>
          <Prose html={text.html} />
        </>
      ) : (
        <Loading />
      )}
    </>
  );
}
