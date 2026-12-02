export type Article = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  read: number; // minutes
  excerpt: string;
  body: string; // HTML
};

const ARTICLE_LIST: Article[] = [
  {
    slug: "how-to-plan-a-stress-free-family-holiday",
    title: "How to Plan a Stress-Free Family Holiday",
    date: "2026-11-18",
    read: 5,
    excerpt:
      "From choosing the right destination to packing smart, here's how to plan a family trip that everyone enjoys, parents included.",
    body: `
<p>A family holiday should be time to reconnect, not a test of patience. The difference between a relaxing trip and an exhausting one usually comes down to planning. Here's the approach our travel planners use when organising trips for families.</p>
<h2>1. Choose a destination that works for every age</h2>
<p>Look for places that offer something for everyone: beaches or pools for younger children, culture or adventure for teenagers, and good food and downtime for adults. Short transfer times from the airport matter more than you might think, especially with toddlers.</p>
<h2>2. Pick the right accommodation layout</h2>
<p>A family suite, apartment or connecting rooms can transform a holiday. Separate sleeping spaces mean early bedtimes don't end the evening for everyone else. Kitchen facilities help with fussy eaters and save money on meals.</p>
<h2>3. Plan one main activity per day</h2>
<p>It's tempting to fill every hour, but over-scheduling leads to tired, unhappy travellers. Plan one highlight each day, like a theme park, a boat trip or a guided tour, and leave the rest flexible.</p>
<h2>4. Book flights at family-friendly times</h2>
<p>Daytime flights are usually easier with young children than red-eyes or very early departures. Where possible, choose direct routes and reserve seats together in advance.</p>
<h2>5. Prepare documents early</h2>
<p>Check passport validity for every family member. Many countries require at least six months' validity. Confirm visa and entry requirements, and if one parent is travelling alone with children, find out whether a consent letter is needed.</p>
<h2>6. Pack a carry-on survival kit</h2>
<ul>
<li>A change of clothes for each child</li>
<li>Snacks and a refillable water bottle</li>
<li>Headphones, books and downloaded entertainment</li>
<li>Basic medicines and any prescriptions</li>
<li>Copies of travel documents and booking confirmations</li>
</ul>
<h2>Let us do the heavy lifting</h2>
<p>Planning around different ages, budgets and interests takes time. Our team can design a family itinerary with the right hotels, activities and transfers, all confirmed before you leave. <a href="/contact/">Get in touch</a> to start planning.</p>`,
  },
  {
    slug: "travel-on-a-budget-without-missing-out",
    title: "Travel on a Budget Without Missing Out",
    date: "2026-11-25",
    read: 4,
    excerpt: "Spending less doesn't have to mean experiencing less. Seven practical ways to stretch your travel budget further.",
    body: `
<p>Great trips aren't defined by how much they cost. With a few smart choices, you can spend less on the things that matter least and keep your budget for the experiences you'll remember.</p>
<h2>1. Be flexible with dates</h2>
<p>Shifting your trip by a few days, or travelling just outside peak season, can make a significant difference to flight and hotel prices. Shoulder seasons often bring pleasant weather and fewer crowds too.</p>
<h2>2. Compare the whole trip, not just the flight</h2>
<p>A cheap fare can become expensive once you add baggage, seat selection and a long transfer from a distant airport. Look at the total cost of getting from your door to your hotel.</p>
<h2>3. Stay a little outside the centre</h2>
<p>Neighbourhoods one or two stops from the main sights are often cheaper, quieter and full of local restaurants. Good public transport links are the key.</p>
<h2>4. Choose where to splurge</h2>
<p>Decide on one or two experiences that really matter to you, like a special dinner, a guided excursion or a room with a view, and economise elsewhere.</p>
<h2>5. Use combination tickets and passes</h2>
<p>Many cities offer attraction passes or combined tickets that save money if you plan to visit several sights. Check what's included before you buy.</p>
<h2>6. Eat like a local</h2>
<p>Markets, bakeries and neighbourhood cafés offer authentic food at a fraction of tourist-area prices. Lunch menus are often better value than dinner.</p>
<h2>7. Ask a travel planner</h2>
<p>A planner can spot better-value routes, package rates and inclusions you might miss when booking piece by piece. At eTourism, every quote is itemised, so you can see where your money goes. <a href="/contact/">Ask us for a quote</a>.</p>`,
  },
  {
    slug: "honeymoon-planning-timeline",
    title: "Honeymoon Planning Timeline: What to Book and When",
    date: "2026-12-01",
    read: 5,
    excerpt:
      "A month-by-month checklist to plan your honeymoon calmly alongside the wedding, so nothing is left to the last minute.",
    body: `
<p>Wedding planning can take over everything, and the honeymoon often gets left until the last minute. This simple timeline helps you plan your first trip together without adding stress.</p>
<h2>9–12 months before</h2>
<ul>
<li>Agree on your budget and the style of trip you both want: relaxing, adventurous, cultural or a mix.</li>
<li>Shortlist destinations and check the weather for your travel dates.</li>
<li>Talk to a travel planner about options and typical costs.</li>
</ul>
<h2>6–9 months before</h2>
<ul>
<li>Book flights and your main accommodation, especially for peak season or popular resorts.</li>
<li>Check passport validity. If one of you is changing your name, find out how this affects your travel documents.</li>
<li>Research visa and vaccination requirements.</li>
</ul>
<h2>3–6 months before</h2>
<ul>
<li>Book key experiences such as a private tour, a special dinner or a spa day.</li>
<li>Arrange travel insurance that covers your full trip.</li>
<li>Let your hotel know you're on honeymoon. Many offer small extras.</li>
</ul>
<h2>1 month before</h2>
<ul>
<li>Confirm airport transfers and any internal travel.</li>
<li>Print or download all confirmations and keep copies in two places.</li>
<li>Notify your bank of travel dates and check card fees abroad.</li>
</ul>
<h2>The week before</h2>
<ul>
<li>Check in online and confirm baggage allowances.</li>
<li>Pack light and leave room for souvenirs.</li>
<li>Hand over to your planner and switch off. You've earned it.</li>
</ul>
<h2>We'll take it from here</h2>
<p>Our <a href="/services/honeymoons-and-destination-weddings/">honeymoon planning service</a> handles every booking and detail, so you can focus on the wedding. <a href="/contact/">Start planning with us</a>.</p>`,
  },
];

export const ARTICLES = [...ARTICLE_LIST].sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
export const formatDate = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
