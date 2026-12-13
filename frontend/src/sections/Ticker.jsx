const items = [
  'General Dentistry',
  'Cosmetic Dentistry',
  'Pediatric Dentistry',
  'Restorative Dentistry',
  'Preventive Dentistry',
  'Orthodontics',
]

function Group() {
  return (
    <div className="sm-ticker-group" aria-hidden="true">
      {items.map((item) => (
        <span key={item}>
          <i className="icon_tooth" />
          {item}
        </span>
      ))}
    </div>
  )
}

export default function Ticker() {
  return (
    <div className="sm-ticker">
      <div className="sm-ticker-track">
        <Group />
        <Group />
      </div>
    </div>
  )
}
