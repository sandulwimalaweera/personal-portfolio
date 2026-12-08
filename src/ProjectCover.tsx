import './project-covers.css'

type CoverKind = 'tracker' | 'suwaderm' | 'expenses' | 'tours'

function TaskPreview() {
  return (
    <div className="pc-window">
      <div className="pc-window-bar"><i /><i /><i /></div>
      <div className="pc-tasks">
        <span className="pc-small">WORKSPACE</span>
        <strong>My tasks</strong>
        {['Plan the week', 'Review the brief', 'Update dashboard'].map((task, index) => (
          <div className="pc-task" key={task}>
            <span className={index === 0 ? 'pc-check pc-done' : 'pc-check'} />
            <span>{task}</span>
            <i />
          </div>
        ))}
      </div>
    </div>
  )
}

function ScanPreview() {
  return (
    <div className="pc-phone">
      <div className="pc-phone-speaker" />
      <span className="pc-small">SUWADERM</span>
      <strong>Skin scan</strong>
      <div className="pc-scan">
        <div className="pc-stem">
          {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
        </div>
        <i className="pc-scan-line" />
      </div>
      <div className="pc-phone-rule" />
    </div>
  )
}

function ExpensePreview() {
  return (
    <div className="pc-ledger">
      <div className="pc-ledger-heading">
        <span className="pc-small">SPENDING</span>
        <span className="pc-coin">$</span>
      </div>
      <strong>Weekly overview</strong>
      <div className="pc-bars">
        {[47, 72, 38, 87, 56, 100, 66].map((height, index) => (
          <span key={index} style={{ height: height + '%' }} />
        ))}
      </div>
      <div className="pc-axis"><span>MON</span><span>SUN</span></div>
    </div>
  )
}

function PostcardPreview() {
  return (
    <div className="pc-postcard">
      <div className="pc-coast"><i className="pc-island" /><i className="pc-sail" /></div>
      <div className="pc-postcard-caption">
        <strong>Island Tours</strong>
        <span className="pc-small">SRI LANKA</span>
      </div>
    </div>
  )
}

export function ProjectCover({ kind }: { kind: CoverKind }) {
  return (
    <div className={'pc-cover pc-' + kind} aria-hidden="true">
      {kind === 'tracker' && <TaskPreview />}
      {kind === 'suwaderm' && <ScanPreview />}
      {kind === 'expenses' && <ExpensePreview />}
      {kind === 'tours' && <PostcardPreview />}
    </div>
  )
}
