const rules = new Intl.PluralRules('pl');
/** 1 temat, 2 tematy, 5 tematów: forms are [one, few, many]. */
export const plural = (count:number, forms:readonly [string,string,string]) => {
  const rule = rules.select(count);
  return forms[rule === 'one' ? 0 : rule === 'few' ? 1 : 2];
};
export const topicCount = (count:number) => `${count} ${plural(count, ['temat','tematy','tematów'])}`;
