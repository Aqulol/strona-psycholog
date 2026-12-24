export type Reference = { author: string; year: number; title: string; publisher: string; href?: string };
const gabbard: Reference = { author: 'Gabbard, G. O.', year: 2017, title: 'Long-Term Psychodynamic Psychotherapy: A Basic Text (wyd. 3)', publisher: 'American Psychiatric Association Publishing' };
const mcWilliams: Reference = { author: 'McWilliams, N.', year: 2004, title: 'Psychoanalytic Psychotherapy: A Practitioner’s Guide', publisher: 'Guilford Press', href: 'https://www.guilford.com/books/Psychoanalytic-Psychotherapy/Nancy-McWilliams/9781593850098' };
export const blogReading: Record<string, Reference[]> = {
  'adhd-u-doroslych': [
    {author:'National Institute for Health and Care Excellence', year:2018, title:'Attention deficit hyperactivity disorder: diagnosis and management (NG87)', publisher:'NICE', href:'https://www.nice.org.uk/guidance/ng87/chapter/recommendations'},
    {author:'Adamou i wsp.', year:2024, title:'The adult ADHD assessment quality assurance standard', publisher:'Frontiers in Psychiatry', href:'https://doi.org/10.3389/fpsyt.2024.1380410'},
  ],
  'psychoterapia-psychodynamiczna-pierwsze-spotkanie': [
    gabbard,
    { author: 'Abbass, A. A. i wsp.', year: 2014, title: 'Short-term psychodynamic psychotherapies for common mental disorders', publisher: 'Cochrane Database of Systematic Reviews', href: 'https://www.cochrane.org/evidence/CD004687_short-term-psychodynamic-psychotherapies-common-mental-disorders' },
    { author: 'Leichsenring, F. i Rabung, S.', year: 2011, title: 'Long-term psychodynamic psychotherapy in complex mental disorders: update of a meta-analysis', publisher: 'The British Journal of Psychiatry', href: 'https://doi.org/10.1192/bjp.bp.110.082776' },
  ],
  'pierwsze-spotkanie-mlodziez-rodzic': [{ author: 'World Health Organization', year: 2025, title: 'Mental health of adolescents', publisher: 'WHO', href: 'https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health' }],
  'tfp-dla-kogo': [
    { author: 'Yeomans, F. E., Clarkin, J. F. i Kernberg, O. F.', year: 2015, title: 'Transference-Focused Psychotherapy for Borderline Personality Disorder: A Clinical Guide', publisher: 'American Psychiatric Publishing' },
    { author: 'Clarkin, J. F., Levy, K. N., Lenzenweger, M. F. i Kernberg, O. F.', year: 2007, title: 'Evaluating Three Treatments for Borderline Personality Disorder: A Multiwave Study', publisher: 'American Journal of Psychiatry', href: 'https://doi.org/10.1176/ajp.2007.164.6.922' },
  ],
  'czy-przeszlosc-ma-znaczenie': [gabbard],
  'dlaczego-sama-swiadomosc-nie-wystarcza': [mcWilliams, gabbard],
  'jak-wybrac-psychoterapeute': [
    { author: 'Polskie Towarzystwo Psychologiczne', year: 2018, title: 'Kodeks etyczny psychologa', publisher: 'PTP', href: 'https://psych.org.pl/dla-psychologow/kodeks-etyczny' },
    { author: 'Serwis pacjent.gov.pl', year: 2024, title: 'Psycholog, psychoterapeuta czy psychiatra?', publisher: 'Gov.pl', href: 'https://pacjent.gov.pl/print/pdf/node/1997' },
    { author: 'Sejm RP', year: 2024, title: 'Ustawa z dnia 19 sierpnia 1994 r. o ochronie zdrowia psychicznego (tekst jednolity, art. 5)', publisher: 'Dz.U. 2024 poz. 917', href: 'https://api.sejm.gov.pl/eli/acts/DU/2024/917/text.html' },
  ],
  'relacja-terapeutyczna-zrodlo-zmiany': [
    { author: 'Flückiger, C., Del Re, A. C., Wampold, B. E. i Horvath, A. O.', year: 2018, title: 'The Alliance in Adult Psychotherapy: A Meta-Analytic Synthesis', publisher: 'Psychotherapy', href: 'https://doi.org/10.1037/pst0000172' }, gabbard,
  ],
  'dlaczego-wybieram-podobnych-partnerow': [
    { author: 'Park, Y. i MacDonald, G.', year: 2019, title: 'Consistency between individuals’ past and current romantic partners’ own reports of their personalities', publisher: 'Proceedings of the National Academy of Sciences', href: 'https://doi.org/10.1073/pnas.1902937116' },
  ],
};

const niceAdhd = blogReading['adhd-u-doroslych'][0];
const aqas = blogReading['adhd-u-doroslych'][1];
const icd:Reference = {author:'World Health Organization',year:2024,title:'Clinical descriptions and diagnostic requirements for ICD-11 mental, behavioural and neurodevelopmental disorders',publisher:'WHO',href:'https://www.who.int/publications/i/item/9789240077263'};
const alliance = blogReading['relacja-terapeutyczna-zrodlo-zmiany'][0];
Object.assign(blogReading,{
  'jak-przygotowac-sie-do-diagnozy-adhd':[niceAdhd,aqas],
  'cechy-borderline-a-zaburzenie-osobowosci':[icd,{author:'Bach, B. i First, M. B.',year:2018,title:'Application of the ICD-11 classification of personality disorders',publisher:'BMC Psychiatry',href:'https://doi.org/10.1186/s12888-018-1908-3'}],
  'adhd-a-borderline-u-doroslych':[niceAdhd,icd,{author:'Weiner, L., Perroud, N. i Weibel, S.',year:2019,title:'Attention Deficit Hyperactivity Disorder and Borderline Personality Disorder in Adults: A Review of Their Links and Risks',publisher:'Neuropsychiatric Disease and Treatment',href:'https://doi.org/10.2147/NDT.S192871'}],
  'jak-rozpoznac-postepy-w-psychoterapii':[alliance,{author:'Lambert, M. J., Whipple, J. L. i Kleinstäuber, M.',year:2018,title:'Collecting and Delivering Progress Feedback: A Meta-Analysis of Routine Outcome Monitoring',publisher:'Psychotherapy',href:'https://doi.org/10.1037/pst0000167'}],
  'czy-mozna-zloscic-sie-na-psychoterapeute':[gabbard,{author:'Eubanks, C. F., Muran, J. C. i Safran, J. D.',year:2018,title:'Alliance Rupture Repair: A Meta-Analysis',publisher:'Psychotherapy',href:'https://doi.org/10.1037/pst0000185'}],
} satisfies Record<string,Reference[]>);

const ptpCode = blogReading['jak-wybrac-psychoterapeute'][0];
const yeomans = blogReading['tfp-dla-kogo'][0];
Object.assign(blogReading,{
  'o-czym-mowic-na-terapii':[gabbard,mcWilliams],
  'uczucia-wobec-terapeuty':[gabbard,{author:'Gabbard, G. O. i Lester, E. P.',year:2003,title:'Boundaries and Boundary Violations in Psychoanalysis',publisher:'American Psychiatric Publishing'},ptpCode],
  'myslenie-czarno-biale-w-relacjach':[yeomans,{author:'Kernberg, O. F.',year:1975,title:'Borderline Conditions and Pathological Narcissism',publisher:'Jason Aronson'},blogReading['tfp-dla-kogo'][1]],
  'prokrastynacja':[{author:'Steel, P.',year:2007,title:'The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure',publisher:'Psychological Bulletin',href:'https://doi.org/10.1037/0033-2909.133.1.65'},{author:'Sirois, F. i Pychyl, T.',year:2013,title:'Procrastination and the Priority of Short-Term Mood Regulation: Consequences for Future Self',publisher:'Social and Personality Psychology Compass',href:'https://doi.org/10.1111/spc3.12011'}],
  'jak-zakonczyc-psychoterapie':[gabbard,{author:'Swift, J. K. i Greenberg, R. P.',year:2012,title:'Premature discontinuation in adult psychotherapy: A meta-analysis',publisher:'Journal of Consulting and Clinical Psychology',href:'https://doi.org/10.1037/a0028226'}],
  'przerwy-w-terapii':[gabbard],
  'jak-zachecic-bliska-osobe-do-terapii':[{author:'Ministerstwo Zdrowia',year:2026,title:'Centra Zdrowia Psychicznego',publisher:'Gov.pl',href:'https://www.gov.pl/web/zdrowie/centra-zdrowia-psychicznego'},{author:'World Health Organization',year:2026,title:'Suicide',publisher:'WHO',href:'https://www.who.int/news-room/fact-sheets/detail/suicide'}],
  'zazdrosc-w-zwiazku':[{author:'Klein, M.',year:1957,title:'Envy and Gratitude: A Study of Unconscious Sources',publisher:'Tavistock Publications'},gabbard],
} satisfies Record<string,Reference[]>);

const cuijpers:Reference = {author:'Cuijpers, P. i wsp.',year:2021,title:'The effects of psychotherapies for depression on response, remission, reliable change, and deterioration: A meta-analysis',publisher:'Acta Psychiatrica Scandinavica',href:'https://doi.org/10.1111/acps.13335'};
Object.assign(blogReading,{
  'czy-psychoterapia-dziala':[cuijpers,{author:'Leichsenring, F., Steinert, C., Rabung, S. i Ioannidis, J. P. A.',year:2022,title:'The efficacy of psychotherapies and pharmacotherapies for mental disorders in adults: an umbrella review and meta-analytic evaluation of recent meta-analyses',publisher:'World Psychiatry',href:'https://doi.org/10.1002/wps.20941'},{author:'Leichsenring, F. i wsp.',year:2023,title:'The status of psychodynamic psychotherapy as an empirically supported treatment for common mental disorders: an umbrella review based on updated criteria',publisher:'World Psychiatry',href:'https://doi.org/10.1002/wps.21104'},alliance],
  'czy-psychoterapia-moze-zaszkodzic':[{author:'Crawford, M. J. i wsp.',year:2016,title:'Patient experience of negative effects of psychological treatment: results of a national survey',publisher:'The British Journal of Psychiatry',href:'https://doi.org/10.1192/bjp.bp.114.162628'},{author:'Strauss, B., Gawlytta, R., Schleu, A. i Frenzl, D.',year:2021,title:'Negative effects of psychotherapy: estimating the prevalence in a random national sample',publisher:'BJPsych Open',href:'https://doi.org/10.1192/bjo.2021.1025'},cuijpers,ptpCode],
  'jak-czesto-chodzic-na-psychoterapie':[{author:'Erekson, D. M., Lambert, M. J. i Eggett, D. L.',year:2015,title:'The relationship between session frequency and psychotherapy outcome in a naturalistic setting',publisher:'Journal of Consulting and Clinical Psychology',href:'https://doi.org/10.1037/a0039774'},{author:'Tiemens, B. i wsp.',year:2019,title:'Lower versus higher frequency of sessions in starting outpatient mental health care and the risk of a chronic course; a naturalistic cohort study',publisher:'BMC Psychiatry',href:'https://doi.org/10.1186/s12888-019-2214-4'},{author:'Bruijniks, S. J. E. i wsp.',year:2020,title:'The effects of once- versus twice-weekly sessions on psychotherapy outcomes in depressed patients',publisher:'The British Journal of Psychiatry',href:'https://doi.org/10.1192/bjp.2019.265'},{author:'Bruijniks, S. J. E. i wsp.',year:2024,title:'Long-term outcomes of once weekly v. twice weekly sessions of cognitive behavioral therapy and interpersonal psychotherapy for depression',publisher:'Psychological Medicine',href:'https://doi.org/10.1017/S0033291723002143'},{author:'Serwis pacjent.gov.pl',year:2025,title:'Psychoterapia',publisher:'Gov.pl',href:'https://pacjent.gov.pl/print/pdf/node/2157'}],
} satisfies Record<string,Reference[]>);
