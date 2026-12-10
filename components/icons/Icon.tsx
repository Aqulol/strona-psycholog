import {areaIcons, serviceIcons, uiIcons} from './icon-paths';

// One line-art set for the whole site (see docs/SYSTEM-IKON.md).
// The stroke is scaled so every icon renders with the same ~1.1 px hairline at any size.
export type UiIconName = keyof typeof uiIcons;
export type ServiceIconName = keyof typeof serviceIcons;
export type AreaIconName = keyof typeof areaIcons;
export type IconName = UiIconName | ServiceIconName | AreaIconName;

const all: Record<string, readonly string[]> = {...areaIcons, ...serviceIcons, ...uiIcons};
const HAIRLINE = 1.15;

export function Icon({name, size = 20, className}: {name: IconName; size?: number; className?: string}) {
  const paths = all[name];
  if (!paths) throw new Error(`Unknown icon: ${name}`);
  const stroke = Math.max(1, Math.min(1.75, +(HAIRLINE * 24 / size).toFixed(2)));
  return <svg className={className ? `icon ${className}` : 'icon'} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {paths.map((d, i) => <path key={i} d={d}/>)}
  </svg>;
}
export default Icon;
