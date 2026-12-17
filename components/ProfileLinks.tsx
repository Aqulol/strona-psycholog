import {professionalProfiles, socialProfiles} from '../lib/professional-profiles';

export default function ProfileLinks({onHome = false}: {onHome?:boolean}) {
  const Heading = onHome ? 'h3' : 'h2';
  return <section className="home-professional">
    <div>
        <Heading>Profile</Heading>
        <ul role="list">{[...professionalProfiles, ...socialProfiles].map(({label, href, icon}) => <li key={href}>
          <a href={href} rel="noreferrer">
            <img src={icon.startsWith('http') ? icon : `/images/profiles/${icon}`} alt="" width="20" height="20" loading="lazy"/>
            <span>{label}</span>
          </a>
        </li>)}</ul>
      </div>
  </section>;
}
