// Short note on local conditions, shown on the Best Time and What to Film guides.
// Owner decision (17 December 2026): the site does not quote government travel advice;
// crews are invited to ask Sawla Films for current information from the ground.

export function TravelAdviceNote() {
  return (
    <aside aria-label="Conditions on the ground" className="bg-cream border-b border-black/[0.06] py-6">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        <div className="max-w-[820px] border-l-2 border-[#8A5A1C] pl-5">
          <p className="text-[10px] font-medium text-ember-ink tracking-[0.14em] uppercase mb-2">
            Conditions on the ground
          </p>
          <p className="text-[13px] font-light text-steel leading-[1.75]">
            Access and local conditions vary across Ethiopia and can change. Before you lock dates, talk to us: we will
            give you the most reliable, up-to-date information on each location from our team on the ground.
          </p>
        </div>
      </div>
    </aside>
  )
}
