export interface TransformationSlide {
  id: string;
  title: string;
  description: string;
  category: string;
  driveUrl: string;
  beforeCaption: string;
  beforeImage: string;
  beforeAlt: string;
  afterCaption: string;
  afterImage: string;
  afterAlt: string;
}

export const HERO_FEATURED = {
  kicker: 'POWERPOINT · THINK-CELL · EXCEL · FRONTEND',
  headline: 'Turning raw slides into executive visual stories.',
  summary:
    'I am Haresh Routhu — a Presentation Specialist at WNS Global Solutions (BCG Process) with an M.Sc. in Computer Science, specializing in Think-Cell quantitative charts, screenshot-to-chart recreation, and frontend development.',
  featuredLabel: 'FEATURED TRANSFORMATION',
  featuredClient: 'BCG',
  featuredImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZ8Z4JAmSb97i24ZYryy7uzK8GlvB3ZDzvpc0cAi-LtWVu2nQ_GM3kcT379_BvCbgjdWxPHsSs5zm-Lmjm_AF63zhvxjpyWrcMyTbxMWhOeXe3OTb_fiwxCOZFVcfiW7gzNUjziSo-WBHyiMNtXGGaxDmLUuz8h2KiQqfro9m6XefgmYNFw9tM52INj6qKfKCt4gHrk8pQ5CRR8z-wdKtIeMq4AoucIQik57VZhh-8OZGiT2HkAETU8k8',
  featuredAlt: 'Redesigned executive PowerPoint organizational chart slide',
  highlights: [
    {
      label: 'M.SC. CS · 8.52',
      sublabel: 'Dr. L. Bullayya College',
      accent: 'primary' as const,
    },
    {
      label: 'THINK-CELL & PPT',
      sublabel: 'WNS Global Solutions',
      accent: 'secondary' as const,
    },
  ],
};

export const TRANSFORMATION_SLIDES: TransformationSlide[] = [
  {
    id: 'ppep-coverage',
    title: 'Template Conversion',
    description:
      'Migrated legacy slides from an outdated maroon deck into a standardized corporate master template with unified typography, color tokens, and grid alignment. Rebuilt icons, legends, and multi-tier process blocks to ensure full brand compliance and crisp visual hierarchy.',
    category: 'POWERPOINT · MASTER TEMPLATE',
    driveUrl:
      'https://drive.google.com/drive/folders/1E26fsvZjhk0XAG-s0SGmKVSEUVvRuTwU?usp=sharing',
    beforeCaption: 'Source draft & unaligned legend',
    beforeImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrA-eHwwHo8kCIrty02ZPElAv-usBVCHv8Wz7-MH51qcTjQURKTsNIJ-pJjbSjpoh6JNwOGur4WzPrR-PlKVwLUyPis3jV4EKZsRK1EGtmCK4kWTa6_NVOi3ne7XuuDe7kb-1rIMC4i9McFR-G7Fr6VwXb4ORsR0BSL85w_jLgFm0jue-a8VlIN8-cK5LTiPFwRPa95kqqNCzcRNABYTiGv5Ia5Mjlju63IMXty3s9wp78Sj2OQ8-P__cQ',
    beforeAlt: 'Before: Source matrix slide in preliminary maroon styling',
    afterCaption: 'Standardized master template layout',
    afterImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBUKVNwDveJfYuJmceD7eFlrzagpFwlsGc7z9K9aD2RzFcd01lovKmeFwpm0sMiOZgEU6hBluvXEAB36D8LFZRpZvmoZrkPbWoM2LLclAN1kVhtB8qD16MRe-2LKzayXextPzNMVMTnooMhUWyvRLxJh2Rb1R_wsniWRyCvrLml-h3lmhy175syXnoOODbAuseDCi5wbdTXI6rFaUc1hv5gAVQgQ0vRTcpYLQOU3zfhOj78y7d7s0hbp6g',
    afterAlt: 'After: Converted master template process matrix slide',
  },
  {
    id: 'firstenergy-org-chart',
    title: 'Formatting + Client-Ready Visual',
    description:
      'Transformed rough draft notes and overlapping callouts into a polished, executive-ready organizational visual with clear reporting lines. Standardized node proportions, spacing, and role indicators so stakeholders can scan complex structures effortlessly.',
    category: 'POWERPOINT · ORG DESIGN',
    driveUrl:
      'https://drive.google.com/drive/folders/15HZB-K6XZjgwKFRUsMpuTq7iGJ8kytj6?usp=sharing',
    beforeCaption: 'Raw draft & sticky notes',
    beforeImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrAoo7JoDZrnt2iKfEC-Pax-SrMEO0otqM_e5sgWa8EEG_7RuSJ8Vx1nZhfOGrBnCdDslgTKYUbvaSUKMBq0kPKKKIdrLObTHeHfH9zRG72bjUvExFTJhgJw0xId_fAuFRaXl0s6F9ykGpP-wOmcpoaU_G5ys2PKwQcK1X8hI0ErzEWpo4Zyv4vvqyZbPjBA5dRLLI-nu9yFHFpJvPZR-mwHDpgP2Z68C7QlfkxLek_26G9yAFOwXAq7XLo',
    beforeAlt: 'Before: Raw org chart PowerPoint slide with overlapping orange notes',
    afterCaption: 'Formatted client-ready visual',
    afterImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCIchGa1X9M-Jk1-oPlKGZz1ODJ9yk9uDYRe1NjyZSW4wLosQAjKRV2ohSopzAtcuxp2j1miDJRfl9GpcDM6cxIAiy0985uV-XoxZj3tvOor1Y7f-fL4AZqPQCtoE6pbevOPhp2SXqQ47MRsGRty8vr_3_jjNmkEOlcfbtulkVd-Oh-ypWfpogVnWA40BRHVqj9FWYwz-CQ5CgmuxB3Njrl8tljE9-oake3kKEkq1aZqn7FRZvXkGjY4Yw',
    afterAlt: 'After: Clean executive PowerPoint org chart with structured resource panel',
  },
  {
    id: 'pharma-price-dispersion',
    title: 'Screenshot to Think-Cell Chart Recreation',
    description:
      'Reconstructed a flat chart screenshot into a 100% accurate, data-driven Think-Cell chart backed by an editable Excel model. Expanded the plot area and calibrated axis scales and data labels to eliminate wasted whitespace while keeping every figure dynamically updatable.',
    category: 'THINK-CELL · DATA RECREATION',
    driveUrl:
      'https://drive.google.com/drive/folders/1kO8Aw3jKtVxEQopbaq_ysMKad0hS5yTx?usp=sharing',
    beforeCaption: 'Flat image & conversion brief',
    beforeImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrAeB97LiOXxNutYQBOYtXpmHhKtiYpdWy79YXYKaaZ9kZHLAkB7xqm6W0D2obhHqa1fsUCIfxiktEXFyXClZKc6stL1qtQxegO0ldGKJPfPUTRcdB3RaRtaDyoXrfkBj2Mm3Fqhovv4LeyEogaBQpLag8SLWuuQ3YzVRc9yJGR61YeqMWC3BX_JYsZuqlbrKNaeBNN0b2D1fDroMmggzgo8ANwfwSX3P2d-a3nMyVrk_A5igH3D_kCTsN8',
    beforeAlt: 'Before: Flat scatter plot image with orange conversion instructions',
    afterCaption: 'Editable Think-Cell scatter plot',
    afterImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrA605QQppMBH_neW4dnUT0bzy-Sx7jKBhpi9Pvxrj5OSN1iUJuGc6Xfe9z7HR51f0tq4VZICK7p4EpdTKV2M2tNEvRMBrLKOg97RMyshHsM8dHyS09caPVp6RAchyp4kK7f_EE-ckiJZwjL7sDoDh_3Ga1Zp07KQkgSAKE49sTNGRdAM4S8WqMMNB2Y4_QDmBuBnsoHQDUhgcmu0fish-RnclA6MVRqZRs569DxF8joCnjETHO2o1zk8-s',
    afterAlt: 'After: Editable Think-Cell scatter plot slide',
  },
  {
    id: 'gates-foundation-bsf',
    title: 'Cleanup Deck',
    description:
      'Refined an unorganized draft deck with alignment sticky notes into a clean, structured multi-model framework following strict slide master guidelines. Applied consistent Ball Pointing indicators, crisp typography, and a dedicated approach sidebar for immediate executive clarity.',
    category: 'POWERPOINT · SLIDE CLEANUP',
    driveUrl:
      'https://drive.google.com/drive/folders/1zV1meM739sr99mmZbVE-7uq4kjUM155s?usp=sharing',
    beforeCaption: 'Source brief & alignment notes',
    beforeImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCZeh52dXIdmUiuLBkyh1y8ZE9nTHsBMPRnHTb4HVBAj6pNLKu6JSbhwkjLRFpR8Fz1psQlbKspgVMahi7QPzeV-R9jqq2f1bUWLye3GfHzMhHC4yc6_WWjUYoI2-IXvo6uuTMqaSain8lXHr4922yzW3pmvtHag_PT4S31x7fPE3-EeC5V9UfMAo6zhv03y9yzpC1dWL_tLcbhyKGPsxwK_VNa-YziPPPlfwqUaSveRpd7lJLnk-mFTUU',
    beforeAlt: 'Before: Unaligned deck brief with orange alignment sticky note',
    afterCaption: 'Structured framework & Ball Pointing',
    afterImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3Jifyniv7zr0yLpj8T9NHQ3TX_PZioAlWbp6Z6A95vc9A84W-xkH4TFDSWK_Igj_2UcEXoUOzyNwaFbbOKgqVt4LKYQO44u5bMq080vrZjRyqvzNiLtWtbw6XoLaLBLHXmpRb3sNCUS5gE7v_y3m_-L4ocjsSf0RiANMRzQp8Nx2qtOgOKEmK9qYEH5jczuBnp1luZbVxJnPCok9YAfngxrVKsaGc1-Sp3q4ce8_68ll1soE0DXR9Jqk',
    afterAlt: 'After: Clean structured models PowerPoint slide',
  },
  {
    id: 'ai-first-b2b-onboarding',
    title: 'Deck of Visuals',
    description:
      'Converted dense, text-heavy draft columns into a cohesive visual storytelling layout featuring structured headers and balanced three-pillar framing. Replaced heavy dark banners with clean visual anchors and scannable hierarchy to improve audience comprehension.',
    category: 'POWERPOINT · VISUAL DESIGN',
    driveUrl:
      'https://drive.google.com/drive/folders/1rU462spW8bwYOH8L7zZGF_T2mdWt49ub?usp=sharing',
    beforeCaption: 'Dark-banner draft & dense columns',
    beforeImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDDvuZ9jtQ_c6cJkryhAY9UxarJYE9sdxWfcXPA4SwCOCeBOe9-CoLks6hxdTvAVwm5qjWCBnnQCfAOFgB3byxlAZMDm_tLqyiZBNJungj8YKqMEXNRh8fvdVLzhNRjCSCzsejtd6Grw_haPqIWb-IS0w0TovWxYDbC1Eci_uflLttdx_CrFA1g1FfydqFabNIeMP_248MLYUVggWhy0bcWwLSKriKdn_kEiRO7tE-0MqxxLnIIuS24wcQ',
    beforeAlt: 'Before: Dark-banner dense PowerPoint draft',
    afterCaption: 'Balanced three-column visual layout',
    afterImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCxYrJ9_Q7B-YITmaiTAhVuW2hpOtoqP5vMXPZlBiAFQVSwiv9BqwG1SrPee8pRRvJBBv1JURzX2TWJL7yhZ48AVZG25zkQeaG5ahJHF2gyPPnXygr5DYJGeniF-2WjsM6FpyXSmTFQBtmM6VRpNunCQxkmeg9lvRdEL2PobULdcOtTv-bfuGRMWQ6_84phDbWtWbXysM-YG5PFUodDHE1cRRIE84uh8-YN7yhvxDbwH1OCinwUqW1npg',
    afterAlt: 'After: Clean three-column visual PowerPoint slide',
  },
  {
    id: 'ziggo-tiger-team',
    title: 'Slide Merging + Full Formatting',
    description:
      'Consolidated fragmented multi-team deliverables and revision markups from separate inputs into a single, unified status tracker table. Standardized status box dimensions, tightened date columns, and optimized vertical density so all five workstreams align cleanly on one slide.',
    category: 'POWERPOINT · TABLE & LAYOUT',
    driveUrl:
      'https://drive.google.com/drive/folders/1ZMBHZHB3JZ5bRETGMtn8EtzpaMO7oiiH?usp=sharing',
    beforeCaption: 'Uneven boxes & markup notes',
    beforeImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBju63VNe6K6gsfmEubRy789C07z10iezGOfNxzt_YBYa1T7v_Azi5FS-S6NX94s1IPBfEeHOC9kxFtFSr82Gq98gY09OpqqRtWeuTnqkkxRkC0qzU8Hk5LvDgPXQbXAWqfNIEk_6q2SvrTBUij0IWZXL-oNJTUEa64o5xW9fGzijAEsiWQ8b9kdBvgLRmduNyd4VpFmkqvOvHdX1RqtVDngl1l-VqMPKeBkrOGmn6H-j5REzSbSpDOUg',
    beforeAlt: 'Before: Deliverable status slide with orange revision note',
    afterCaption: 'Merged grid & balanced columns',
    afterImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrD6kW5CB-EKmFpeendwAsvMtmA6g70a6APqL5TXi7Zd6w19iqle4tiyl_OvOaMAcEeO94P_RahlM-3jh6NsbLjrUvPo16jiE7cMvNYruBdgWLeGWBVpm4IxZ7Vzvp7wzlHCKqCIUZ2SiL9IIdmNh9cgyRjlnZc7gLJeL3D6507Bd-yUvErq5y5bhZhu9vgvAK7Wrhj5PMOQ8VNV9bbAcw3bb-efI2c-Yb_Wv-lBIMyD8j97fGn0rmZbZw',
    afterAlt: 'After: Merged and formatted five-team deliverable tracker slide',
  },
  {
    id: 'latam-bath-shower',
    title: 'Deck of Dark Template Visuals',
    description:
      'Elevated a dark-theme presentation slide by framing quantitative donut charts and KPI rows inside crisp, high-contrast structural containers. Introduced vertical color bars, subtle dividers, and a highlighted commentary callout tailored specifically for dark-mode readability.',
    category: 'POWERPOINT · DARK THEME VISUALS',
    driveUrl:
      'https://drive.google.com/drive/folders/1n--UE6l-v_x21hAc6ehH83dkBi4lpXGE?usp=sharing',
    beforeCaption: 'Unframed donut & soft callout',
    beforeImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrB_DbJdEpKWmYQEErkmGZT586zOC8pFDApI2RmNf7RiHfuQY4CBnrvQHKOsbRFJPKuF_yxDHfZpVB_XF7WaBEHxNeOR1aFfqz2h_k0aCBseEfQ5K7PqFwlZrb-xf0KP_dOSfxeAnqQ03YrjQXoXyAwjrmDV96_RfAorNm2xlZJtzL-BbNY7yWvgfPLCM2LhxnMKQX6ojQU7ftFCKdmvsL4YegK9DM6-fl6glaACJ3yio0Vz1OJtddBfig',
    beforeAlt: 'Before: Dark-theme market landscape slide',
    afterCaption: 'Framed dark-mode hierarchy & callout',
    afterImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrD2k4Iv3RQoNLlPhKM3mMJyyRVv2keHfwf-pBHinyF3zoYs8AVIbJOYiPO0KuRR0nnz-_LG2o5YrSyazz_q1DoK7uEXANVUZO3jg75qXT0I0T1K5uaIoT5IrHng0eqqtDTCNB62P5EqpoWQJq6T5B3HkMAKssrWq0nDHuuMI9cDMi3hCVShRVIYV04keIh4QXVWmJzUt0hzeVY-_5kZ8WfYfB2sKf4NuUHk3D8B13RIhhlf3hxJuyq26Mo',
    afterAlt: 'After: Framed dark-theme market landscape PowerPoint slide',
  },
];

export interface CredentialCardData {
  kicker: string;
  icon: 'design' | 'school';
  title: string;
  description: string;
  skills: string[];
  accent: 'secondary' | 'primary';
}

export const CREDENTIAL_CARDS: CredentialCardData[] = [
  {
    kicker: 'WNS GLOBAL SOLUTIONS · AUG 2025 – PRESENT',
    icon: 'design',
    title: 'Presentation Specialist (BCG Process)',
    description:
      'Building Waterfalls, Marimekkos, and Gantts in Think-Cell, reverse-engineering screenshots into 100% accurate Excel models, and applying Ball Pointing, Harvey Balls, and Slide Master governance across global EE4P client templates.',
    skills: ['Think-Cell', 'PowerPoint & Excel', 'Ball Pointing'],
    accent: 'secondary',
  },
  {
    kicker: 'EDUCATION & FELLOWSHIPS',
    icon: 'school',
    title: 'M.Sc. Computer Science',
    description:
      'Dr. Lankapalli Bullayya College, Visakhapatnam (8.52 CGPA) · B.Sc. (MECS) at Mrs. AVN Degree College (8.04 CGPA). Completed fellowships at Hyper Verge Academy (JavaScript & Frontend) and Antar IoT (Data Analytics).',
    skills: ['M.Sc. CS (8.52)', 'HTML / CSS / JS', 'Data Analytics'],
    accent: 'primary',
  },
];

export const BIO_DATA = {
  kicker: 'VISAKHAPATNAM, AP · ENGLISH, TELUGU, HINDI',
  headline: 'Analytical rigor meets creative presentation craft.',
  paragraphs: [
    'I’m Haresh Routhu, a Presentation Specialist at WNS Global Solutions (BCG Process) with an M.Sc. in Computer Science and a strong technical background in frontend development.',
    'From reconstructing flat screenshots and sketches into 100% accurate editable Excel data models and Think-Cell charts to enforcing Slide Master hierarchy, I combine technical problem-solving with high-end visual slide creation.',
  ],
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBuAI8MXzA5zmJck-nsOCldnWF0BDbzpaRTie_0jRynRp80C4ZAvgR19FENvpnpA-FkqWlQLOmSwlyAt_BjgGHhGByZ5cJr4tY4Inl98OIz8LKcpqdI8lMFGfdpqZar0lT3hxv0JuHy6fPCDkunn1UopPQmF29pH_CLKmwOddYbx8qyA1ilAcrIqe27Rbt-PMoeMzSk38-Q-PwJUWUq46DE-2M37UuE9UKJsgDdKH33_AQgKa9wTtOwu6M',
  portraitAlt: 'Portrait of Haresh Routhu',
  email: 'hareshrouthu2002@gmail.com',
  phone: '+91 70321 60709',
  location: 'VISAKHAPATNAM, AP · M.SC. COMPUTER SCIENCE',
};
