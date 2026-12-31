import Link from "next/link";

const tiers = [
  { name: "Short reads", recommended: "$1.99", range: "$0.99–$2.99", detail: "Short stories, essays, poetry collections and compact guides." },
  { name: "Standard books", recommended: "$4.99", range: "$3.99–$6.99", detail: "Novels, biographies, general non-fiction and complete digital editions." },
  { name: "Specialist editions", recommended: "$9.99", range: "$7.99–$12.99", detail: "Research-led, illustrated, annotated or substantial specialist works." },
  { name: "Audiobooks", recommended: "$8.99", range: "$4.99–$14.99", detail: "Professionally narrated editions, priced separately from the ebook." },
];

export default function PublishPage() {
  return (
    <main className="publishPage">
      <header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><nav><Link href="/library">Library</Link><Link href="/">Home</Link></nav></header>
      <section className="publishHero">
        <p className="eyebrow">✧ THE ARCHIVARA PUBLISHING DESK</p>
        <h1>Give your work<br /><em>a world to reach.</em></h1>
        <p>Publish original books, authorised translations, illustrated editions and narrated works for a global readership.</p>
        <div className="publishStatus"><span aria-hidden="true">✧</span><div><strong>Publisher onboarding is being prepared.</strong><small>We are completing secure accounts, manuscript storage, rights review and checkout before accepting live submissions or payments.</small></div></div>
      </section>
      <section className="publishSection" id="pricing">
        <p className="eyebrow">01 / RECOMMENDED STARTING PRICES</p>
        <h2>Fair prices. Global reach.</h2>
        <p className="publishLead">Suggested USD retail ranges for digital editions. A publisher will choose the final price for each eligible edition; these are guidance, not automatic charges.</p>
        <div className="priceGrid">
          {tiers.map((tier) => <article className="priceCard" key={tier.name}><h3>{tier.name}</h3><strong>{tier.recommended}</strong><small>Suggested price · typical range {tier.range}</small><p>{tier.detail}</p></article>)}
        </div>
        <div className="pricingPrinciples">
          <h3>Archivara pricing principles</h3>
          <ul>
            <li>Each edition has its own price, currency and rights record.</li>
            <li>Public-domain source texts should remain free to access where possible; a new, rights-cleared translation or narrated edition may be priced separately.</li>
            <li>Free samples and open-access works can be offered alongside paid editions.</li>
            <li>No checkout or author payout is enabled until payment processing, refunds, taxes and publisher verification are configured.</li>
          </ul>
        </div>
      </section>
      <section className="publishSection publishSteps">
        <p className="eyebrow">02 / HOW PUBLISHING WILL WORK</p>
        <h2>From manuscript to global shelf.</h2>
        <div className="cards">
          <article><span>01 ✧</span><h3>Submit</h3><p>Provide book details, manuscript, cover artwork and publisher contact information.</p></article>
          <article><span>02 ✧</span><h3>Verify</h3><p>Our editorial desk checks authorship, translation permissions, source provenance and distribution rights.</p></article>
          <article><span>03 ✧</span><h3>Prepare</h3><p>Approved editions receive accessible reading files, cover metadata, language labels and optional audio or video resources.</p></article>
          <article><span>04 ✧</span><h3>Publish</h3><p>Set the edition price, preview the listing and publish after editorial and rights approval.</p></article>
        </div>
      </section>
      <section className="publishSection publishNotice">
        <p className="eyebrow">03 / OUR PROMISE</p>
        <h2>Not just uploaded. Properly published.</h2>
        <p>Archivara will not publish a book simply because someone uploads a file. Every public edition must have a clear rights basis, accurate contributor credits, a source record and an editorial approval. We will never sell a reader access to a work we do not have permission to distribute.</p>
        <Link className="cta" href="/library">Explore the global collection ↗</Link>
      </section>
      <footer><span>ARCHIVARA</span><p>The world&apos;s knowledge, preserved.</p></footer>
    </main>
  );
}
