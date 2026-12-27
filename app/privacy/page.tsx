import Link from "next/link"
import type { Metadata } from "next"
import PageContent from "@/components/layout/page-content"
import { LINKS } from "@/lib/links"

export const metadata: Metadata = {
  title: "Privacy  -  Finlay Ekins",
  description: "What this website and my personal apps collect, and what happens to it.",
  alternates: { canonical: `${LINKS.site.base}/privacy` },
  // Reached by link only: not in the nav, footer or sitemap.
  robots: { index: false, follow: false },
}

const email = LINKS.social.email.replace("mailto:", "")

export default function PrivacyPage() {
  return (
    <PageContent className="pt-16 sm:pt-24 pb-20">
      <article className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl">
          <nav className="mb-8">
            <Link
              href="/"
              className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Home
            </Link>
          </nav>

          <header className="mb-8">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-primary mb-4">
              Last updated 28 December 2026
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold leading-tight text-foreground">Privacy</h1>
          </header>

          <div className="post-content">
            <p>
              This is my personal website. I collect as little as I can, I don&apos;t run ads, and I
              don&apos;t sell anyone&apos;s information.
            </p>

            <h2>This website</h2>
            <ul>
              <li>
                <strong>Newsletter:</strong> if you subscribe, your email address and how you found
                the site go to Beehiiv, which sends the newsletter. Every issue has an unsubscribe link.
              </li>
              <li>
                <strong>Comments:</strong> your name and comment are public. If you add your email, only
                I can see it.
              </li>
              <li>
                <strong>Likes:</strong> your browser keeps a random ID so a like only counts once. It
                doesn&apos;t say who you are.
              </li>
              <li>
                <strong>Spam:</strong> comments and likes are stored with a scrambled version of your IP
                address, to help stop abuse.
              </li>
            </ul>
            <p>
              The site runs on Vercel, comments and likes are stored with Supabase, and Resend emails me
              when someone comments. They handle this information only to run those services, and may
              keep their own short-term logs.
            </p>

            <h2>Finlay-Brain-Read</h2>
            <p>
              Finlay-Brain-Read is a private app I made for myself. It connects to my own Google Drive so
              I can find and read my files. It isn&apos;t offered to anyone else.
            </p>
            <ul>
              <li>It can only read files. It can&apos;t change, share or delete them.</li>
              <li>
                It uses Google Drive data only to find files and answer my questions about them. An AI
                assistant I use may read a file to do that.
              </li>
              <li>The data isn&apos;t sold, used for ads or shared with anyone else.</li>
              <li>
                The sign-in is kept on my own server. Access can be removed at any time in{" "}
                <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
                  Google account settings
                </a>
                .
              </li>
            </ul>
            <p>
              Its use of information received from Google APIs follows the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>

            <h2>Questions or removal</h2>
            <p>
              To see, fix or delete anything I hold about you, email{" "}
              <a href={LINKS.social.email}>{email}</a>.
            </p>
          </div>
        </div>
      </article>
    </PageContent>
  )
}
