// Markup from nhsuk-frontend 10.7.2 components/task-list/template.njk.

type TaskTag = { text: string; colour?: string | false; border?: boolean; classes?: string }

type TaskItem = {
  heading?: { text?: string }
  href?: string
  hint?: { text?: string }
  status?: { tag?: TaskTag }
}

function tagClass(tag: TaskTag) {
  const classes = ['nhsuk-tag']
  if (tag.colour === false) classes.push('nhsuk-tag--no-colour')
  else if (tag.colour) classes.push(`nhsuk-tag--${tag.colour}`)
  if (tag.border === false) classes.push('nhsuk-tag--no-border')
  if (tag.classes) classes.push(tag.classes)
  return classes.join(' ')
}

export function TaskList({ idPrefix = 'task', items = [] }: { idPrefix?: string; items?: TaskItem[] }) {
  return (
    <ul className="nhsuk-task-list">
      {items.map((item, index) => {
        const number = index + 1
        const statusId = `${idPrefix}-${number}-status`
        const hintId = item.hint?.text ? `${idPrefix}-${number}-hint` : undefined
        const describedBy = [hintId, statusId].filter(Boolean).join(' ')
        return (
          <li className={['nhsuk-task-list__item', item.href ? 'nhsuk-task-list__item--with-link' : ''].filter(Boolean).join(' ')} key={item.href || item.heading?.text || index}>
            <div className="nhsuk-task-list__name-and-hint">
              {item.href ? (
                <a className="nhsuk-task-list__link nhsuk-link" href={item.href} aria-describedby={describedBy}>
                  {item.heading?.text}
                </a>
              ) : (
                <div>{item.heading?.text}</div>
              )}
              {item.hint?.text ? (
                <div className="nhsuk-task-list__hint" id={hintId}>
                  {item.hint.text}
                </div>
              ) : null}
            </div>
            <div className="nhsuk-task-list__status" id={statusId}>
              {item.status?.tag ? <strong className={tagClass(item.status.tag)}>{item.status.tag.text}</strong> : null}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
