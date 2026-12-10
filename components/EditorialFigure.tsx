import {illustrations, type IllustrationKey} from '../lib/illustrations';

export default function EditorialFigure({name}: {name: IllustrationKey}) {
  const {file, alt} = illustrations[name];
  return <figure className="editorial-figure">
    <img src={`/images/ilustracje/${file}.svg`} width="960" height="480" alt={alt} loading="lazy" decoding="async"/>
  </figure>;
}
