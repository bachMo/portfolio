import { usePrefs } from '../i18n/PrefsContext';
import useLink from '../hooks/useLink';
import Tx from '../components/Tx';
import img, { arah } from '../assets';
import { ScrollFX, Band, NextCase } from '../components/Showcase';
import Reel from '../components/Reel';

const html = (s) => ({ __html: s });
const ITEMS = ['01', '02', '03', '04'];
const NUMS = [
  ['4', 'ar.n1'],
  ['100', 'ar.n2'],
  ['3', 'ar.n3'],
  ['0 F', 'ar.n4'],
];
const OUT = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
);

export default function CaseArah() {
  const { t, lang } = usePrefs();
  const L = useLink();
  const shots = arah[lang] || arah.fr;
  return (
    <main id="case-arah" className="sx-case">
      <ScrollFX page="arah" />
      <div className="wrap">
        <div className="case-nav">
          <a className="pill" href={L('home', 'travaux')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span dangerouslySetInnerHTML={html(t('case.back'))} />
          </a>
          <span className="mono muted">
            <span dangerouslySetInnerHTML={html(t('case.label'))} />
            {' 05 / 05'}
          </span>
        </div>

        <section className="case-hero">
          <span className="sx-casenum" data-par="0.12" aria-hidden="true">05</span>
          <span className="mono acc" dangerouslySetInnerHTML={html(t('ar.k'))} />
          <Tx as="h1" html={'Ara<em>h!</em>'} delay={250} />
          <p className="lede" dangerouslySetInnerHTML={html(t('ar.lede'))} />
          <div className="facts4">
            <div>
              <small dangerouslySetInnerHTML={html(t('f.role'))} />
              <span dangerouslySetInnerHTML={html(t('ar.role'))} />
            </div>
            <div>
              <small dangerouslySetInnerHTML={html(t('f.status'))} />
              <span dangerouslySetInnerHTML={html(t('ar.status'))} />
            </div>
            <div>
              <small dangerouslySetInnerHTML={html(t('f.langs'))} />
              <span dangerouslySetInnerHTML={html(t('ar.langs'))} />
            </div>
            <div>
              <small>STACK</small>
              <span>React · Three.js · FastAPI · PostgreSQL</span>
            </div>
          </div>
        </section>
        <Band items={[...t('ar.k').split('·'), 'Open source', 'React', 'Three.js', 'FastAPI', 'PostgreSQL'].map((w) => w.trim())} caps />
        <div className="case-reel" data-scrub=""><Reel id="arah" label="Arah!" /></div>

        <div className="browser" data-scrub="">
          <div className="frame">
            <div className="bar">
              <i />
              <i />
              <i />
              <span>araah.site</span>
            </div>
            <img src={shots.home} alt={t('ar.lede')} loading="lazy" />
          </div>
        </div>

        <section className="block two">
          <h2 dangerouslySetInnerHTML={html(t('ar.h'))} />
          <div>
            {ITEMS.map((n, i) => (
              <div className="item" key={n}>
                <span className="n">{n}</span>
                <div>
                  <b dangerouslySetInnerHTML={html(t(`ar.${i + 1}.t`))} />
                  <span dangerouslySetInnerHTML={html(t(`ar.${i + 1}.d`))} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="ar-stage" data-scrub="">
          <div className="ar-shots">
            <figure>
              <img src={shots.offre} alt={t('ar.cap1')} loading="lazy" width="1200" height="750" />
              <figcaption dangerouslySetInnerHTML={html(t('ar.cap1'))} />
            </figure>
            <figure>
              <img src={shots.radar} alt={t('ar.cap2')} loading="lazy" width="1200" height="750" />
              <figcaption dangerouslySetInnerHTML={html(t('ar.cap2'))} />
            </figure>
          </div>
          <div className="ar-bet">
            <div>
              <span className="mono muted" dangerouslySetInnerHTML={html(t('ar.bet'))} />
              <p className="serif big-bet" dangerouslySetInnerHTML={html(t('ar.bet.t'))} />
            </div>
            <div>
              <p className="muted" dangerouslySetInnerHTML={html(t('ar.bet.d'))} />
              <div className="app-links">
                <a className="pill solid magnetic" href="https://araah.site" target="_blank" rel="noopener noreferrer">
                  <span dangerouslySetInnerHTML={html(t('ar.try'))} />
                  {OUT}
                </a>
                <a className="pill" href="https://github.com/bachMo/arah" target="_blank" rel="noopener noreferrer">
                  <span dangerouslySetInnerHTML={html(t('ar.code'))} />
                  {OUT}
                </a>
              </div>
            </div>
          </div>
        </div>

        <figure className="ar-wide" data-scrub="">
          <img src={shots.constellation} alt={t('ar.cap3')} loading="lazy" width="1200" height="750" />
          <figcaption dangerouslySetInnerHTML={html(t('ar.cap3'))} />
        </figure>

        <section className="block panels">
          <div className="panel">
            <span className="mono muted" dangerouslySetInnerHTML={html(t('ar.res'))} />
            <div className="nums">
              {NUMS.map(([n, k]) => (
                <div key={k}>
                  <strong>{n}</strong>
                  <span dangerouslySetInnerHTML={html(t(k))} />
                </div>
              ))}
            </div>
          </div>
          <div className="panel">
            <span className="mono muted" dangerouslySetInnerHTML={html(t('ar.safe'))} />
            <p className="big" dangerouslySetInnerHTML={html(t('ar.safe.t'))} />
            <p className="muted" dangerouslySetInnerHTML={html(t('ar.safe.d'))} />
          </div>
        </section>

        <NextCase href={L('leeral')} name="Leeral" label={t('case.next')} kicker={t('le.k')} img={img.leeralExplication} />
      </div>
    </main>
  );
}
