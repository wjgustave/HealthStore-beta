// Markup from nhsuk-frontend 10.7.2 components/tables/template.njk.

type Cell = { text?: string; html?: string; classes?: string }

function cellClass(base: string, cell: Cell) {
  return [base, cell.classes].filter(Boolean).join(' ')
}

export function Table({
  caption,
  head = [],
  rows = [],
  firstCellIsHeader,
}: {
  caption?: { text?: string; size?: string }
  head?: Cell[]
  rows?: Cell[][]
  firstCellIsHeader?: boolean
}) {
  return (
    <table className="nhsuk-table">
      {caption?.text ? (
        <caption className={['nhsuk-table__caption', caption.size ? `nhsuk-table__caption--${caption.size}` : ''].filter(Boolean).join(' ')}>
          {caption.text}
        </caption>
      ) : null}
      {head.length > 0 ? (
        <thead className="nhsuk-table__head">
          <tr className="nhsuk-table__row">
            {head.map((cell, index) => (
              <th className={cellClass('nhsuk-table__header', cell)} scope="col" key={cell.text || index}>
                {cell.text}
              </th>
            ))}
          </tr>
        </thead>
      ) : null}
      <tbody className="nhsuk-table__body">
        {rows.map((row, rowIndex) => (
          <tr className="nhsuk-table__row" key={rowIndex}>
            {row.map((cell, cellIndex) => {
              const header = firstCellIsHeader && cellIndex === 0
              const className = cellClass(header ? 'nhsuk-table__header' : 'nhsuk-table__cell', cell)
              if (cell.html) {
                return header ? (
                  <th className={className} scope="row" key={cellIndex} dangerouslySetInnerHTML={{ __html: cell.html }} />
                ) : (
                  <td className={className} key={cellIndex} dangerouslySetInnerHTML={{ __html: cell.html }} />
                )
              }
              return header ? (
                <th className={className} scope="row" key={cellIndex}>
                  {cell.text}
                </th>
              ) : (
                <td className={className} key={cellIndex}>
                  {cell.text}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
