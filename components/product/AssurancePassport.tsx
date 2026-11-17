import type { AssuranceDomain, AssuranceDomainStatus } from '@/lib/content/productModel'

export const STATUS_LABELS: Record<AssuranceDomainStatus, string> = {
  verified_current: 'Available',
  verified_review_due: 'Verified — review due',
  declared_pending: 'Declared — verification pending',
  incomplete: 'Incomplete',
  expired: 'Expired / superseded',
  not_applicable: 'Not applicable',
}

export const STATUS_TAG: Record<AssuranceDomainStatus, string> = {
  verified_current: 'nhsuk-tag nhsuk-tag--green',
  verified_review_due: 'nhsuk-tag nhsuk-tag--grey',
  declared_pending: 'nhsuk-tag nhsuk-tag--white',
  incomplete: 'nhsuk-tag nhsuk-tag--red',
  expired: 'nhsuk-tag nhsuk-tag--red',
  not_applicable: 'nhsuk-tag nhsuk-tag--grey',
}

export default function AssurancePassport({ domains }: { domains: AssuranceDomain[] }) {
  const material = domains.filter((d) => d.status === 'incomplete' || d.status === 'expired')
  return (
    <div>
      {material.length > 0 ? (
        <div className="nhsuk-card nhsuk-card--warning">
          <div className="nhsuk-card__content">
            <h3 className="nhsuk-card__heading">
              <span className="nhsuk-u-visually-hidden">Important: </span>
              Material assurance gaps
            </h3>
            <ul className="nhsuk-list nhsuk-list--bullet">
              {material.map((d) => (
                <li key={d.domain}>{d.domain}: {d.summary}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
      <table className="nhsuk-table">
        <caption className="nhsuk-table__caption nhsuk-u-visually-hidden">Assurance domains</caption>
        <thead className="nhsuk-table__head">
          <tr className="nhsuk-table__row">
            <th className="nhsuk-table__header" scope="col">Domain</th>
            <th className="nhsuk-table__header" scope="col">Status</th>
            <th className="nhsuk-table__header" scope="col">Summary</th>
          </tr>
        </thead>
        <tbody className="nhsuk-table__body">
          {domains.map((d) => (
            <tr key={d.domain} className="nhsuk-table__row">
              <td className="nhsuk-table__cell">{d.domain}</td>
              <td className="nhsuk-table__cell nhsuk-u-nowrap">
                <strong className={STATUS_TAG[d.status]}>{STATUS_LABELS[d.status]}</strong>
                {d.review_due ? <p className="nhsuk-body-s nhsuk-u-margin-top-1 nhsuk-u-margin-bottom-0">Review due: {d.review_due}</p> : null}
              </td>
              <td className="nhsuk-table__cell">
                {d.summary}
                {d.residual_action ? <p className="nhsuk-body-s nhsuk-u-margin-top-1 nhsuk-u-margin-bottom-0"><strong>Local action:</strong> {d.residual_action}</p> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
