import { getCMS } from '@/lib/cms'
import { heroSection } from '@/lib/sections'
import { LiveTeam } from '@/components/live-team'
import { SetupRequired } from '@/components/setup-required'

// The hero is fetched on the server (prerendered at build, refreshed at most
// every 60s) — no client-side loading state, and the content is in the HTML
// for crawlers. Use `export const dynamic = 'force-dynamic'` instead for
// per-request rendering.
export const revalidate = 60

export default async function Home() {
  const cms = getCMS()

  // The root layout already shows this page when the env isn't configured;
  // this keeps the page itself safe to render (and type-check) standalone.
  if (!cms) {
    const hasSlug = Boolean(process.env.BASED_CMS_SLUG)
    const hasKey = Boolean(process.env.BASED_CMS_KEY)
    return <SetupRequired hasSlug={hasSlug} hasKey={hasKey} keyInvalid={hasSlug && hasKey} />
  }

  // Server-rendered: typed as InferSectionType<typeof heroSection>[]
  const hero = await cms.getSection(heroSection)

  return (
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem' }}>
      {hero.length === 0 ? (
        <section style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h1>Welcome</h1>
          <p style={{ color: '#666' }}>
            Add hero content in the CMS dashboard to get started.
          </p>
        </section>
      ) : (
        hero.map((item, i) => (
          <section
            key={i}
            style={{
              textAlign: 'center',
              padding: '4rem 0',
              backgroundImage: item.image ? `url(${item.image})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <h1>{item.heading}</h1>
            {item.subheading && <p>{item.subheading}</p>}
            {item.ctaText && item.ctaLink && (
              <a
                href={item.ctaLink}
                style={{
                  display: 'inline-block',
                  marginTop: '1rem',
                  padding: '0.75rem 1.5rem',
                  background: '#000',
                  color: '#fff',
                  borderRadius: 6,
                  textDecoration: 'none',
                }}
              >
                {item.ctaText}
              </a>
            )}
          </section>
        ))
      )}

      {/* Realtime: updates in the browser as soon as content changes in the CMS */}
      <LiveTeam />
    </main>
  )
}
