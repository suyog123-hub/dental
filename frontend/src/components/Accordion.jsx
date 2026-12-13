import { Fragment, useState } from 'react'

export default function Accordion({ items, idPrefix = 'accordion', className = '' }) {
  const [active, setActive] = useState(null)

  const toggle = (i) => setActive((current) => (current === i ? null : i))

  return (
    <div className={`accordion s2 ${className}`.trim()}>
      <div className="accordion-section">
        {items.map((item, i) => (
          <Fragment key={`${idPrefix}-${i}`}>
            <div
              className={`accordion-section-title ${active === i ? 'active' : ''}`}
              data-tab={`#${idPrefix}-a${i + 1}`}
              onClick={() => toggle(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') toggle(i)
              }}
            >
              {item.q}
            </div>
            <div
              className={`accordion-section-content ${active === i ? 'open' : ''}`}
              id={`${idPrefix}-a${i + 1}`}
            >
              {item.a}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
