export default function SectionHeading({ index, label, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-index">
        <span>Section {index}</span>
        <span>{index} / VI</span>
      </div>
      <div className="section-heading-main">
        <div>
          <p className="section-eyebrow">{label}</p>
          <h2 className="section-title">{title}</h2>
        </div>
        {description && <p className="section-sub">{description}</p>}
      </div>
    </div>
  )
}
