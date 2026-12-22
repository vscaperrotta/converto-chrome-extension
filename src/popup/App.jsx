import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Repeat } from '@coolicons/react';
import { DEFAULT_BASES, basesAreValid, convert, describeBases } from '@utils/conversion';
import UnitPicker from './components/UnitPicker';
import pkg from '../../package.json';

const SETTINGS_KEY = 'converto-base-settings';
const settings = [
  { unit: 'REM', label: 'REM', description: 'Root font size' },
  { unit: 'EM', label: 'EM', description: 'Current font size' },
  { unit: '%', label: 'Container', description: 'Width used for %' },
  { unit: 'BASE', label: 'Base unit', description: 'Pixels per base unit' },
];

function loadBases() {
  try {
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY));
    return stored && basesAreValid(stored) ? stored : DEFAULT_BASES;
  } catch {
    return DEFAULT_BASES;
  }
}

export default function App() {
  const [from, setFrom] = useState('PX');
  const [to, setTo] = useState('REM');
  const [input, setInput] = useState('');
  const [edited, setEdited] = useState('from');
  const [bases, setBases] = useState(loadBases);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef(null);
  const [message, setMessage] = useState('');
  const valid = basesAreValid(bases);
  const converted = edited === 'from' ? convert(input, from, to, bases) : convert(input, to, from, bases);
  const fromValue = edited === 'from' ? input : converted;
  const toValue = edited === 'to' ? input : converted;
  const invalidInput = input.trim() !== '' && !Number.isFinite(Number(input.trim().replace(',', '.')));

  useEffect(() => {
    if (!valid) return;
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(bases)); } catch { /* Continue without persistence. */ }
  }, [bases, valid]);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 2200);
    return () => clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    if (settingsOpen) settingsRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [settingsOpen]);

  function changeValue(side, value) {
    setEdited(side);
    setInput(value);
    setMessage('');
  }

  function selectPreset(unit) {
    setInput(fromValue);
    setEdited('from');
    setFrom('PX');
    setTo(unit);
    setMessage('');
  }

  function swap() {
    setFrom(to);
    setTo(from);
    setEdited(edited === 'from' ? 'to' : 'from');
    setMessage('');
  }

  async function copyResult() {
    if (!toValue || !valid || invalidInput) return;
    try {
      await navigator.clipboard.writeText(toValue);
      setMessage('Copied to clipboard');
    } catch {
      setMessage('Could not copy. Please try again.');
    }
  }

  return <main className={`app ${settingsOpen ? 'app--settings-open' : ''}`}>
    <header className='app__header'><span className='app__brand'>converto</span><span className='app__kana' lang='ja' aria-label='コンヴェルト'>{Array.from('コンヴェルト', (character, index) => <span className='kana-character' aria-hidden='true' style={{ '--kana-index': index }} key={index}>{character}</span>)}</span></header>
    <p className='app__eyebrow'>Convert units</p>
    <h1>Make it fit.</h1>
    <p className='app__intro'>Convert CSS units instantly.</p>
    <div className='presets' aria-label='Conversion shortcuts'>
      {['REM', 'EM', '%'].map(unit => <button key={unit} type='button' className={from === 'PX' && to === unit ? 'is-active' : ''}
        aria-pressed={from === 'PX' && to === unit} onClick={() => selectPreset(unit)}>PX → {unit}</button>)}
    </div>
    <div className='conversion'>
      <div className='conversion__column'><label htmlFor='from-value'>From</label><div className='conversion__tile'>
        <div className='conversion__unit'><UnitPicker label='From unit' value={from} onChange={setFrom} /></div>
        <input id='from-value' type='text' inputMode='decimal' autoComplete='off' placeholder='0' value={fromValue}
          onChange={event => changeValue('from', event.target.value)} />
      </div></div>
      <button className='conversion__swap' type='button' onClick={swap} aria-label='Swap units'><Repeat size={19} /></button>
      <div className='conversion__column'><label htmlFor='to-value'>To</label><div className={`conversion__tile conversion__tile--result ${message === 'Copied to clipboard' ? 'is-copied' : ''}`} title='Click to copy result'
        onClick={event => { if (!event.target.closest('.unit-picker')) copyResult(); }}>
        <div className='conversion__unit'><UnitPicker label='To unit' value={to} onChange={setTo} /></div>
        <input id='to-value' type='text' inputMode='decimal' autoComplete='off' placeholder='0' value={toValue}
          onChange={event => changeValue('to', event.target.value)} />
        {message === 'Copied to clipboard' && <span className='conversion__copied' aria-hidden='true'><Check size={12} /> Copied</span>}
      </div></div>
    </div>
    <div className='conversion__footer'><span>Calculated instantly</span><button type='button' onClick={copyResult}
      className={message === 'Copied to clipboard' ? 'is-copied' : ''}
      disabled={!toValue || !valid || invalidInput}>{message === 'Copied to clipboard' ? <><Check size={15} /> Copied</> : <><Copy size={15} /> Copy result</>}</button></div>
    <div className={`app__status ${['Copied to clipboard', 'Default values restored'].includes(message) && valid && !invalidInput ? 'app__status--toast' : ''}`} role='status' aria-live='polite'>
      {['Copied to clipboard', 'Default values restored'].includes(message) && valid && !invalidInput && <Check size={16} aria-hidden='true' />}
      {!valid ? 'Enter base values greater than zero.' : invalidInput ? 'Enter a valid number.' : message}
    </div>
    <div className='settings-summary'><div><strong>Conversion settings</strong><small>{describeBases(from, to, bases)}</small></div>
      <button type='button' aria-expanded={settingsOpen} aria-controls='settings-panel' onClick={() => setSettingsOpen(!settingsOpen)}>
        {settingsOpen ? 'Close ↑' : 'Customize →'}
      </button>
    </div>
    {settingsOpen && <section ref={settingsRef} id='settings-panel' className='settings-panel' aria-label='Conversion settings'>
      <div className='settings-panel__heading'><div><h2>Conversion settings</h2><p>Change the reference values. Your result updates instantly.</p></div>
        <button type='button' onClick={() => { setBases({ ...DEFAULT_BASES }); setMessage('Default values restored'); }}>Reset</button>
      </div>
      <div className='settings-panel__grid'>{settings.map(item => <label key={item.unit}>
        <strong>{item.label}</strong><small>{item.description}</small>
        <span><input type='number' min='0.001' step='any' value={bases[item.unit]} aria-label={`${item.label} in pixels`}
          aria-invalid={bases[item.unit] === '' || !Number.isFinite(Number(bases[item.unit])) || Number(bases[item.unit]) <= 0}
          onChange={event => { setBases({ ...bases, [item.unit]: event.target.value }); setMessage(''); }} /> px</span>
      </label>)}</div>
      <p className='settings-panel__note'>Enter values greater than zero. Your settings are saved on this device.</p>
      <button type='button' className='settings-panel__done' onClick={() => setSettingsOpen(false)}>Done</button>
    </section>}
    <footer className='app__version'>v{pkg.version}</footer>
  </main>;
}
