import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { moveOptionIndex, type OptionMove } from '../../shared/menuSelect'

export type MenuOption = { value: string; label: string }

type MenuSelectProps = {
  id: string
  value: string
  options: MenuOption[]
  disabled?: boolean
  onChange: (value: string) => void
}

function placeMenu(trigger: HTMLElement, menu: HTMLElement) {
  const rect = trigger.getBoundingClientRect()
  const gap = 4
  const height = menu.offsetHeight
  const spaceBelow = window.innerHeight - rect.bottom
  const top =
    spaceBelow < height + gap && rect.top > spaceBelow ? rect.top - gap - height : rect.bottom + gap
  const width = menu.offsetWidth
  const maxLeft = Math.max(8, window.innerWidth - width - 8)
  menu.style.left = `${Math.min(rect.left, maxLeft)}px`
  menu.style.top = `${Math.max(8, top)}px`
}

export default function MenuSelect({ id, value, options, disabled, onChange }: MenuSelectProps) {
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const locked = disabled || options.length === 0
  const current = options.find((option) => option.value === value)
  const shown = current?.label ?? (value || '—')

  function openMenu() {
    if (locked) return
    const index = options.findIndex((option) => option.value === value)
    setActive(index >= 0 ? index : 0)
    setOpen(true)
  }

  function choose(index: number) {
    const option = options[index]
    if (!option) return
    onChange(option.value)
    setOpen(false)
  }

  function move(kind: OptionMove) {
    setActive((index) => moveOptionIndex(index, kind, options.length))
  }

  useEffect(() => {
    if (!open) return
    function onPointer(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Node)) return
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [open])

  useLayoutEffect(() => {
    if (!open) return
    const trigger = rootRef.current
    const menu = menuRef.current
    if (!trigger || !menu) return
    const place = () => placeMenu(trigger, menu)
    place()
    menu.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [open, active, options])

  return (
    <div ref={rootRef} className="relative inline-block max-w-full">
      <button
        type="button"
        id={id}
        disabled={locked}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        className="flex w-max max-w-full cursor-pointer items-center rounded-md border border-[var(--border)] bg-[var(--bg-base)] py-2 pr-8 pl-3 text-left font-mono text-sm text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (locked) return
          if (event.key === 'Escape') {
            if (!open) return
            event.preventDefault()
            setOpen(false)
            return
          }
          if (!open) {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              openMenu()
            }
            return
          }
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            move('down')
          } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            move('up')
          } else if (event.key === 'Home') {
            event.preventDefault()
            move('home')
          } else if (event.key === 'End') {
            event.preventDefault()
            move('end')
          } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            choose(active)
          }
        }}
      >
        <span className="truncate" title={shown}>
          {shown}
        </span>
        <span
          aria-hidden
          className={[
            'pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[var(--text-muted)]',
            open ? 'rotate-180' : '',
          ].join(' ')}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 4.5 6 8l3.5-3.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
      {open
        ? createPortal(
            <ul
              ref={menuRef}
              id={listId}
              role="listbox"
              aria-labelledby={id}
              className="fixed z-30 w-max max-w-[min(24rem,calc(100vw-1rem))] max-h-64 overflow-x-hidden overflow-y-auto rounded-md border border-[var(--border)] bg-[var(--bg-panel)] py-1 shadow-md"
            >
              {options.map((option, index) => {
                const selected = option.value === value
                const highlighted = index === active
                return (
                  <li
                    key={`${option.value}-${index}`}
                    role="option"
                    aria-selected={selected}
                    data-active={highlighted ? 'true' : undefined}
                    title={option.label}
                    className={[
                      'block max-w-full cursor-pointer truncate px-3 py-1.5 font-mono text-sm',
                      selected ? 'bg-[var(--accent)]/15 text-[var(--accent)]' : 'text-[var(--text-primary)]',
                      highlighted && !selected ? 'bg-[var(--bg-base)]' : '',
                    ].join(' ')}
                    onMouseEnter={() => setActive(index)}
                    onMouseDown={(event) => {
                      event.preventDefault()
                      choose(index)
                    }}
                  >
                    {option.label}
                  </li>
                )
              })}
            </ul>,
            document.body,
          )
        : null}
    </div>
  )
}
