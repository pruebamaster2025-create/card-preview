import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const initial = {
  showMedia: true,
  showTag: true,
  showActions: true,
  showDescription: true,
  showCaption: true,
  showSubhead: true,
  caption: 'Overline',
  headline: 'Headline',
  subhead: 'Subhead',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, labore et dolore magna aliqua.',
  tag: 'label',
};

function BasicCard({ settings }) {
  return (
    <article className="basic-card" aria-label="Basic Card">
      {settings.showTag && <span className="tag">{settings.tag}</span>}
      {settings.showMedia && (
        <div className="media-icon" aria-label="Icono de tarjeta">
          <span className="card-glyph"><i /></span>
        </div>
      )}
      <div className="content">
        <div className="text-stack">
          {settings.showCaption && <span className="caption">{settings.caption}</span>}
          <strong className="headline">{settings.headline}</strong>
          {settings.showSubhead && <span className="subhead">{settings.subhead}</span>}
        </div>
        {settings.showDescription && <p className="description">{settings.description}</p>}
      </div>
      {settings.showActions && (
        <div className="actions"><button type="button">Label</button></div>
      )}
    </article>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="toggle-row">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="switch" aria-hidden="true" />
    </label>
  );
}

function App() {
  const [settings, setSettings] = useState(initial);
  const update = (key, value) => setSettings(current => ({ ...current, [key]: value }));
  const toggle = key => () => update(key, !settings[key]);

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">UI KIT · COMPONENT PREVIEW</p>
          <h1>Basic Card</h1>
          <p className="intro">Previsualización React con los tokens y propiedades documentados en Figma.</p>
        </div>
        <a className="figma-link" href="https://www.figma.com/design/m54ZE3JUZIfsnW2WJzvnHd/UI-kit?node-id=11540-25418" target="_blank" rel="noreferrer">Abrir en Figma ↗</a>
      </header>

      <section className="workspace">
        <div className="preview-panel">
          <div className="panel-heading"><span>COMPONENTE</span><span>328 × 286 · base</span></div>
          <div className="stage"><BasicCard settings={settings} /></div>
        </div>
        <aside className="controls-panel">
          <div className="panel-heading"><span>PROPIEDADES</span><span>Basic Card</span></div>
          <div className="controls-body">
            <h2>Visibilidad</h2>
            <Toggle label="showMedia" checked={settings.showMedia} onChange={toggle('showMedia')} />
            <Toggle label="showTag" checked={settings.showTag} onChange={toggle('showTag')} />
            <Toggle label="showActions" checked={settings.showActions} onChange={toggle('showActions')} />
            <Toggle label="showDescription" checked={settings.showDescription} onChange={toggle('showDescription')} />
            <Toggle label="showCaption" checked={settings.showCaption} onChange={toggle('showCaption')} />
            <Toggle label="showSubhead" checked={settings.showSubhead} onChange={toggle('showSubhead')} />
            <h2 className="content-heading">Contenido</h2>
            <label className="field"><span>caption</span><input value={settings.caption} onChange={e => update('caption', e.target.value)} /></label>
            <label className="field"><span>headline</span><input value={settings.headline} onChange={e => update('headline', e.target.value)} /></label>
            <label className="field"><span>subhead</span><input value={settings.subhead} onChange={e => update('subhead', e.target.value)} /></label>
            <label className="field"><span>tag</span><input value={settings.tag} onChange={e => update('tag', e.target.value)} /></label>
            <label className="field description-field"><span>description</span><textarea rows="3" value={settings.description} onChange={e => update('description', e.target.value)} /></label>
          </div>
        </aside>
      </section>
      <footer>Tokens Figma aplicados como variables CSS · hover del botón activo</footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
