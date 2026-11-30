/**
 * A product's short name, for headings inside its pages ("The problem Luscii
 * addresses"). A name in the form "{Name} for {condition}", such as "Luscii for
 * COPD", shortens to {Name}; any other name is already short. The H1, captions,
 * page titles and catalogue cards keep the full name.
 */
export function productShortName(appName: string): string {
  const at = appName.indexOf(' for ')
  return at > 0 ? appName.slice(0, at) : appName
}
