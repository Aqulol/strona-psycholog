import { Icon } from './icons/Icon';

export default function ReadingTime({ minutes }: { minutes: number }) {
  return <span className="reading-time">
    <Icon name="clock" size={16}/>
    {minutes} min czytania
  </span>;
}
