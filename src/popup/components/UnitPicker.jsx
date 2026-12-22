import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from '@coolicons/react';
import { UNITS } from '@utils/conversion';

export default function UnitPicker({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  function openMenu() {
    setOpen(true);
    requestAnimationFrame(() => optionRefs.current[UNITS.findIndex(unit => unit.value === value)]?.focus());
  }

  function choose(unit) {
    onChange(unit);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleOptionKey(event, index) {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }
    let next;
    if (event.key === 'ArrowDown') next = (index + 1) % UNITS.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + UNITS.length) % UNITS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = UNITS.length - 1;
    else return;
    event.preventDefault();
    optionRefs.current[next]?.focus();
  }

  return (
    <div className='unit-picker' ref={containerRef}>
      <button ref={triggerRef} type='button' className='unit-picker__trigger' aria-label={label}
        aria-haspopup='listbox' aria-expanded={open} onClick={() => open ? setOpen(false) : openMenu()}
        onKeyDown={event => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault();
            openMenu();
          }
        }}>
        {value}<ChevronDown size={16} />
      </button>
      {open && <div className='unit-picker__menu' role='listbox' aria-label={label}>
        {UNITS.map((unit, index) => <button key={unit.value} type='button' role='option'
          aria-selected={value === unit.value} tabIndex={-1}
          ref={element => { optionRefs.current[index] = element; }}
          onClick={() => choose(unit.value)} onKeyDown={event => handleOptionKey(event, index)}>
          <span>{unit.value}</span><small>{unit.label}</small>
        </button>)}
      </div>}
    </div>
  );
}
