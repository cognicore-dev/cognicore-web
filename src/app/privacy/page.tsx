import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { links, mcp, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: "What the hosted CogniCore service collects, how it is used, and the choices you have.",
  path: "/privacy",
});

/* Mirrors PRIVACY.md in the cognicore-env repository. Update both together. */
export default function PrivacyPage() {
  const mail = <a href={`mailto:${links.email}`}>{links.email}</a>;
  const siteHost = site.url.replace("https://www.", "https://");

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" lead={<>Effective date: 5 December 2026</>} />
      <div className="wrap py-12">
        <article className="prose-cc max-w-[68ch]">
          <p>
            This policy explains what data the hosted CogniCore service collects, how it is used, and the choices you
            have. It covers the hosted MCP server at <code>{new URL(mcp.url).origin}</code>, which is what you use when
            you connect CogniCore to Claude, ChatGPT or another AI app.
          </p>
          <p>
            It does <strong>not</strong> cover the open-source <code>cognicore-env</code> Python package when you run it
            yourself. In that case your data stays on your own machine and nothing is sent to us.
          </p>

          <h2>In short</h2>
          <p>
            Historical ChatGPT archives imported through the Retrospective Memory Engine live in a separate SQLite
            database. When you explicitly enable history sync, the hosted service stores a copy of the archive as
            imported in your signed-in account so your other devices can restore it. This includes source messages,
            derived claims, attachment references, and verification receipts.{" "}
            <a href={links.docs.historySync}>History sync, redaction, and deletion</a>
          </p>
          <ul>
            <li>
              You sign in with Google or GitHub. With Google we receive <strong>your Google account ID only</strong>,
              not your name, email, contacts, Drive or any other Google data. With GitHub we keep your{" "}
              <strong>GitHub user ID and username</strong> only, not your email, repositories or private data.
            </li>
            <li>
              We store <strong>what you ask CogniCore to remember</strong>, in a database that belongs to your account
              alone.
            </li>
            <li>
              We <strong>do not sell</strong> your data, show ads, use analytics trackers, or use your data to train AI
              models.
            </li>
            <li>You can delete individual memories at any time, and ask us to delete everything.</li>
          </ul>

          <h2>What we collect</h2>
          <p>
            <strong>1. Your sign-in identity.</strong> When you connect, you sign in with Google or with GitHub. The two
            are kept apart: signing in with each gives you two separate CogniCore accounts, and we never link them,
            including by email address.
          </p>
          <p>
            <em>If you sign in with Google:</em> we ask Google only to confirm who you are (the <code>openid</code>{" "}
            permission), not for your name, email address, profile picture, contacts, Drive or any other data. Google
            tells us one thing: the numeric ID of your Google account, which does not reveal your name or email address.
            Your account inside CogniCore is identified as <code>google:&lt;that ID&gt;</code>. Google also gives us
            temporary tokens during sign-in; we use them once to confirm the ID and do not store them.
          </p>
          <p>
            <em>If you sign in with GitHub:</em> we request no GitHub permissions beyond your public profile. GitHub
            returns that public profile, and we keep two things from it: your numeric GitHub user ID and your username.
            Your account inside CogniCore is identified as <code>github:&lt;your user ID&gt;</code>. GitHub gives us a
            temporary access token during sign-in; we use it once to read your ID and username, and do not store it.
          </p>
          <p>
            <strong>2. What you store through CogniCore&apos;s tools.</strong> This is the content the service exists to
            keep for you, for example:
          </p>
          <ul>
            <li>facts and notes you ask it to remember</li>
            <li>
              session handoffs your AI app saves for you: the goal, current state, decisions, open tasks and facts it
              writes, not the conversation itself
            </li>
            <li>
              documents you add (PDF, image, text or Markdown files), split into sections. Text in images and scanned
              pages is read on our server; documents are not sent to any other service. If you attach a file in ChatGPT,
              our server downloads it from OpenAI&apos;s file storage.
            </li>
          </ul>
          <p>
            The hosted service no longer offers its experience, Figma and ElevenLabs tools. Anything you stored with
            them earlier (recorded experiences, Figma design data, ElevenLabs voice preferences) stays in your account
            until you delete it or ask us to.
          </p>
          <p>
            Two other features were removed. Session summaries that the hosted service saved automatically from long
            conversations remain in your account until you delete them: ask your AI app to recall them (they are
            labelled <code>conversation_summary</code>) and to forget them by ID, or ask us. Marketplace profiles and
            listings created before the marketplace was removed (your account ID, memory counts and categories,
            reputation, prices and any purchase records) remain on the server until you ask us to delete them; there is
            no longer a tool to remove them.
          </p>
          <p>
            <strong>Sessions synced from your computer, if you turn sync on.</strong> If you run{" "}
            <code>cognicore login</code> on your computer, the CogniCore plugin for Claude Code and Codex also uploads
            each session&apos;s handoff to your account. That&apos;s the goal, current state, open tasks, decisions with
            their reasons, facts, exact values such as ticket IDs and versions, the paths of files mentioned, and the
            project folder&apos;s path. It is not the transcript. Secrets detected in it are redacted on your computer
            and again on our server. Until you sign in this way, the plugin sends us nothing.{" "}
            <code>cognicore logout</code> stops it.
          </p>
          <p>
            <strong>Project context stays on your computer.</strong> <code>.cognicore/context.md</code> is a file in
            your repository, and each item in it records the date, who added it (your git <code>user.name</code>, or the
            agent&apos;s name) and the session it came from. Suggested items waiting for you to accept them are kept in{" "}
            <code>~/.cognicore/mcp/project_suggestions.json</code>, with a short hash of each item you accepted or
            dismissed so it isn&apos;t suggested again. Neither is uploaded to us. The file reaches other people only if
            you commit and push it.
          </p>
          <p>
            <strong>3. Not your conversations.</strong> No CogniCore tool accepts your conversation or its transcript.
            The server receives only the arguments your AI app passes when it calls a tool, such as the text of a memory
            to save or a search query. The one exception is history sync, described at the top: if you turn it on, the
            ChatGPT archives you import, including their messages, are stored in your account.
          </p>
          <p>
            <strong>4. Technical data.</strong> Server logs: our web server and app record the IP address, time,
            requested address, status code and any errors for each request. We keep them on our own server for up to 14
            days to run and secure the service. We set one short-lived sign-in cookie (up to 10 minutes) and no
            analytics or advertising cookies.
          </p>

          <h2>How we use it</h2>
          <p>Only to run the service:</p>
          <ul>
            <li>to sign you in and keep your session active</li>
            <li>to store your memories and return them to you when your AI app asks</li>
            <li>to keep the service secure and to fix problems</li>
          </ul>
          <p>We do not sell your data, use it for advertising, or use it to train AI models.</p>

          <h2>Where it is stored, and who can see it</h2>
          <p>
            Your memories are kept in a separate database for your account, named with a one-way hash of your account
            ID. Other users cannot read it. The service runs on servers operated by our hosting provider (currently
            Microsoft Azure, in South Korea), so your data may be stored and processed outside your country.
          </p>

          <h2>Sharing</h2>
          <p>We share data only in these cases:</p>
          <ul>
            <li>
              <strong>The AI app you use.</strong> Results of the tools you call are returned to the app you connected
              (such as Claude or ChatGPT), and that app&apos;s own privacy policy applies to them.
            </li>
            <li>
              <strong>Services that run CogniCore:</strong>
              <ul>
                <li>Google and GitHub, for sign-in, depending on which you choose</li>
                <li>our hosting provider (currently Microsoft Azure), which stores the data and runs the server</li>
                <li>
                  Cloudflare, which provides the domain name service for <code>cognicoree.tech</code> and hosts the
                  website at <a href={siteHost}>{siteHost}</a>
                </li>
              </ul>
            </li>
            <li>
              <strong>
                Sarvam AI (India), for sessions synced with <code>cognicore login</code>.
              </strong>{" "}
              The hosted service currently uses Sarvam AI to shorten long synced sessions. When a session synced from
              your computer has a long handoff (about 3,000 tokens or more), our server sends the summary part of it to
              Sarvam AI to be rewritten: the goal, state, decisions, open tasks, facts and file paths, after secrets are
              redacted, up to about 6,000 tokens. It is not the transcript. The shorter version replaces it in your
              account, and every ID, version and path must still match the original. Sarvam&apos;s own privacy policy
              applies to that request. Tool calls made directly in claude.ai, ChatGPT or another AI app, including
              sessions saved there, are never sent to Sarvam AI. The request is sent over an encrypted (HTTPS)
              connection and obvious secrets such as keys and tokens are removed first; Sarvam receives the remaining
              text in readable form to produce the summary.
            </li>
            <li>
              <strong>When required by law</strong>, or to protect the service and its users from abuse.
            </li>
          </ul>

          <h2>How long we keep it</h2>
          <ul>
            <li>
              <strong>Your memories:</strong> until you delete them or ask us to delete your data.
            </li>
            <li>
              <strong>Backups:</strong> we copy the stored databases to our hosting provider&apos;s storage nightly, so
              the service can be restored after a failure, and each backup is deleted automatically after 30 days. Our
              storage provider can keep a deleted backup for up to 7 more days, so a memory you delete is gone from the
              live service immediately and from all backups within about 40 days.
            </li>
            <li>
              <strong>Sign-in tokens:</strong> expire automatically; access tokens after 1 hour, refresh tokens after 30
              days.
            </li>
            <li>
              <strong>Server logs:</strong> deleted after 14 days.
            </li>
          </ul>
          <p>If we shut the service down, we will delete the stored data.</p>

          <h2>Your choices</h2>
          <ul>
            <li>
              <strong>Delete a memory or document:</strong> ask your AI app to forget it (this uses the{" "}
              <code>cognicore_forget</code> or <code>cognicore_remove_document</code> tool).
            </li>
            <li>
              <strong>Delete or export everything:</strong> email us at {mail}. If you signed in with GitHub, write
              from, or mention, that GitHub account. If you signed in with Google, we do not receive your email address
              and cannot look your account up by it, so tell us and we will work with you to identify the account. We
              will act on the request within 30 days.
            </li>
            <li>
              <strong>Disconnect:</strong> remove CogniCore in your AI app&apos;s connector settings. You can also
              remove its access in your Google Account under{" "}
              <em>Security → Your connections to third-party apps &amp; services</em>, or on GitHub under{" "}
              <em>Settings → Applications → Authorized OAuth Apps</em>. Disconnecting stops access but does not delete
              stored memories; ask us if you want them deleted.
            </li>
          </ul>
          <p>
            Depending on where you live, you may have further rights over your data, such as access or correction.
            Contact us to use them.
          </p>

          <h2>Security</h2>
          <p>
            Connections use HTTPS. Sign-in uses OAuth 2.1 with PKCE, and access is granted through short-lived signed
            tokens. Each account&apos;s memories are kept in its own database. The server&apos;s code is open source, so
            how it handles data can be checked: <a href={links.github}>{links.github.replace("https://", "")}</a>. No
            system is perfectly secure, but we work to protect your data and will tell affected users about any breach
            that puts their data at risk.
          </p>

          <h2>Children</h2>
          <p>CogniCore is not intended for children under 13.</p>

          <h2>Changes</h2>
          <p>
            If we change this policy, we will update the effective date above. If a change significantly affects how
            your data is used, we will announce it in the project&apos;s repository before it takes effect.
          </p>

          <h2>The website</h2>
          <p>
            The website at <a href={siteHost}>{siteHost}</a> sets no cookies and uses no analytics. It is hosted on
            Cloudflare, which keeps standard request logs (such as IP address and requested page) to deliver and secure
            the site.
          </p>

          <h2>Contact</h2>
          <p>Email: {mail}</p>
          <p>
            For questions that are not private, you can also open an issue on <a href={links.issues}>GitHub</a>. Please
            do not post personal data in public issues.
          </p>
        </article>
      </div>
    </>
  );
}
