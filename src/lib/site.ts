/**
 * Everything a pastor or volunteer is likely to change lives in this file:
 * service times, special events, giving, address and links.
 *
 * Sources for every fact below:
 *  - FB = the church's Facebook page (facebook.com/p/LivingStone-Community-Church-100064700949455)
 *  - FLYER = the church's own "Join Us!" / Evangelism / Men's Ministry graphics on Facebook
 *  - FORM = the Small Church Grant website request Pastor Matt Cirre sent on 15 Nov 2026
 *  - MAPS = the Google listing for 16443 New Dennison Rd
 * Anything we could not source is left blank rather than guessed. See README.md.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://livingstone.elijahdesent.com";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain (they own LivingstoneChurchOnline.org) this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** Southern Illinois. Central time. */
export const TZ = "America/Chicago";

export const church = {
  // They write it as one word with a capital S. FB page name + the sign painted on the building.
  name: "LivingStone Community Church",
  short: "LivingStone",
  street: "New Dennison Rd",
  streetNumber: "16443",
  city: "Marion",
  stateCode: "IL",
  state: "Illinois",
  zip: "62959",
  /** Their own words, from the Facebook intro. */
  welcome: "We are a country SBC church outside of Marion, IL.",
  /**
   * FORM: the number Pastor Matt gave us. It is his mobile, not a church line —
   * see "Confirm with the church" in README.md before go-live.
   * printf 9288532057 | base64
   */
  phoneB64: "OTI4ODUzMjA1Nw==",
  mapsUrl: "https://www.google.com/maps?q=16443+New+Dennison+Rd,+Marion,+IL+62959",
  facebook: "https://www.facebook.com/p/LivingStone-Community-Church-100064700949455/",
  // Official channel supplied by Eli and verified against its public Atom feed.
  youtube: "https://www.youtube.com/@livingstonecommunitychurch618",
  youtubeChannelId: "UCWpG4kpllXWsKi1Mr4HA2Fg",
  youtubeFeed:
    "https://www.youtube.com/feeds/videos.xml?channel_id=UCWpG4kpllXWsKi1Mr4HA2Fg",
};

export const pastor = {
  name: "Matt Cirre",
  title: "Pastor",
  styled: "Pastor",
  /** His own photo: Matt with his wife and daughter at the church's Easter backdrop. */
  photo: "/photos/pastor-matt-family.jpg",
  photoAlt:
    "Pastor Matt Cirre holding his young daughter, standing beside his wife in front of the church’s hand-lettered “He is Risen” Easter banner",
};

/** Their mission statement, word for word from the Facebook intro. */
export const mission =
  "Our mission is to glorify God by proclaiming the Gospel of Jesus Christ through the power of the Holy Spirit, for the salvation of the lost & the edification of the Church!";

/** The three phrases that ring their seal. The whole site hangs off these. */
export const creed = [
  {
    verb: "Know Christ",
    href: "/gospel",
    linkLabel: "What is the Gospel?",
    line: "Before anything else, we want you to know who Jesus is and what He has done.",
  },
  {
    verb: "Preach Christ",
    href: "/sermons",
    linkLabel: "Recent sermons",
    line: "We open the Bible and work straight through it, week after week.",
  },
  {
    verb: "Glorify Christ",
    href: "/calendar",
    linkLabel: "What's coming up",
    line: "We gather to worship, to pray together, and to go out on mission.",
  },
] as const;

/**
 * The regular week. `nth` limits a service to certain weeks of the month
 * (e.g. worship on the first and third Sundays only).
 */
export type Service = {
  id: string;
  name: string;
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  time24: string;
  nth?: number[];
  rule: string;
  note: string;
};

export const services: Service[] = [
  {
    id: "sunday-school",
    name: "Sunday School",
    dow: 0,
    time24: "09:30",
    rule: "Every Sunday",
    note: "Classes for every age before worship.",
  },
  {
    id: "worship",
    name: "Worship Service",
    dow: 0,
    time24: "10:45",
    rule: "Every Sunday",
    note: "Singing, prayer, and preaching straight through a book of the Bible.",
  },
  {
    // FLYER: "every 1st & 3rd Wednesday night @ 6:30pm".
    id: "prayer-night",
    name: "Evangelism & Prayer Night",
    dow: 3,
    time24: "18:30",
    nth: [1, 3],
    rule: "1st & 3rd Wednesday",
    note: "Come & be the church on mission for Christ our King.",
  },
];

/**
 * Special events. Give each one a start date and an `endsOn` date; it drops
 * off the site by itself the day after it ends (the layout re-renders hourly).
 * Dates are YYYY-MM-DD.
 */
export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  endsOn: string;
  /** Shown instead of a time. Leave out when `time24` is set. */
  when?: string;
  time24?: string;
  summary: string;
  href?: string;
};

export const events: SpecialEvent[] = [
  {
    // FORM: "Coming up: Christmas Eve Service". Time not given — see README.
    id: "christmas-eve",
    title: "Christmas Eve Service",
    start: "2026-12-24",
    endsOn: "2026-12-24",
    when: "Time to be announced",
    summary:
      "Carols, candlelight and the reading of the Christmas story. Everyone is welcome — bring your neighbours.",
    href: "/christmas-eve",
  },
  {
    // FORM: "Pastor's 1 year anniversary". Exact date not given — see README.
    id: "pastor-anniversary",
    title: "Pastor Matt's First Year",
    start: "2026-12-27",
    endsOn: "2026-12-27",
    when: "Date to be confirmed",
    summary: "A Sunday to thank God for Pastor Matt's first year with us, and for what He has done in it.",
  },
  {
    // FB, 12 Nov 2026: the November–December Prayer Initiative.
    id: "prayer-initiative",
    title: "November – December Prayer Initiative",
    start: "2026-11-01",
    endsOn: "2026-12-31",
    when: "All through November and December",
    summary:
      "Two requests, every day: our community in the Thanksgiving and Christmas season, and our own church family.",
    href: "/prayer-initiative",
  },
  {
    // FLYER: men's breakfast, 7:00–8:30am, select Saturdays, in the Fellowship Hall.
    // Dates are set month by month — this entry carries the standing details only.
    id: "mens-breakfast",
    title: "Men's Ministry Breakfast",
    start: "2026-12-05",
    endsOn: "2026-12-05",
    when: "7:00 – 8:30 am · date to be confirmed",
    summary:
      "Breakfast, Bible devotion and prayer in the Fellowship Hall. Select Saturdays — ask Pastor Matt for the next date.",
  },
];

/**
 * Online giving. Put their real Cash App / Givelify / Tithe.ly / PayPal link
 * in `url` and the Give page shows a button. Leave `url` empty and the page
 * says how to give in person and offers to help set one up.
 *
 * FORM: "Giving today: Nothing online yet." Left empty on purpose.
 */
export const giving = {
  provider: "",
  url: "",
  label: "Give online",
};

/** Keep labels short: long uppercase labels wrap and break the header on phones. */
export const nav: { href: string; label: string; short: string }[] = [
  { href: "/visit", label: "Visit", short: "Visit" },
  { href: "/sermons", label: "Sermons", short: "Sermons" },
  { href: "/calendar", label: "Calendar", short: "Calendar" },
  { href: "/gospel", label: "The Gospel", short: "Gospel" },
  { href: "/beliefs", label: "Beliefs", short: "Beliefs" },
  { href: "/about", label: "About", short: "About" },
  { href: "/resources", label: "Resources", short: "Resources" },
  { href: "/give", label: "Give", short: "Give" },
  { href: "/contact", label: "Contact", short: "Contact" },
];
