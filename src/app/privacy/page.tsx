import type { Metadata } from "next";
import LegalPageLayout from "@/components/layouts/LegalPageLayout";
import { pageMetadata } from "@/lib/pageMetadata";
import { CONTACT_INBOX } from "@/lib/links";

// Every statement here should match what the app actually does. When the app
// changes how it handles data, update this page (and the App Store privacy
// labels) in the same release.

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Drift collects, uses, and protects your data, including how the Family plan handles children's information. We never sell your data or show ads.",
  path: "/privacy",
});

const sections = [
  { id: "overview", title: "Overview" },
  { id: "information-collect", title: "Information We Collect" },
  { id: "on-device", title: "What Stays on Your Device" },
  { id: "how-we-use", title: "How We Use Information" },
  { id: "ai-verification", title: "Recordings & AI Checks" },
  { id: "social", title: "Friends" },
  { id: "family", title: "Family Plan & Children" },
  { id: "data-sharing", title: "Service Providers" },
  { id: "data-retention", title: "Data Retention & Deletion" },
  { id: "your-choices", title: "Your Choices & Rights" },
  { id: "security", title: "Security" },
  { id: "older-versions", title: "Older App Versions" },
  { id: "website", title: "This Website" },
  { id: "changes", title: "Changes" },
  { id: "contact", title: "Contact Us" },
];

const Mail = () => <a href={`mailto:${CONTACT_INBOX}`}>{CONTACT_INBOX}</a>;

const PrivacyPage = () => (
  <LegalPageLayout
    title="Privacy Policy"
    intro="We've kept this short and human-readable. Here's exactly what Drift collects, why, and who can see it."
    lastUpdated="December 28, 2026"
    sections={sections}
  >
    <section id="overview">
      <h2>Overview</h2>
      <p>
        This policy explains what information the Drift iPhone app and this
        website collect, how we use it, and the choices you have. In short: we
        collect what the app needs to work, we don&apos;t show ads, and we
        never sell your data.
      </p>
      <p>
        Drift has two kinds of accounts. <strong>Personal</strong> accounts
        are for people 13 and older. <strong>Child</strong> accounts exist
        only inside a parent&apos;s Family plan and collect much less. See{" "}
        <a href="#family">Family Plan &amp; Children</a>.
      </p>
    </section>

    <section id="information-collect">
      <h2>Information We Collect</h2>
      <p>For personal and parent accounts:</p>
      <ul>
        <li>
          <strong>Account information:</strong> your email address, or the
          identifier Apple or Google gives us if you sign in with them, plus a
          username and an optional profile photo. Passwords are handled by our
          authentication provider; we never see them.
        </li>
        <li>
          <strong>Task and time data:</strong> the tasks you create, complete or
          delete (title, length, category), your screen-time balance, and the
          minutes you earn and use. Accounts made before version 2.0 may also
          hold levels, XP and streaks from features we&apos;ve removed.
        </li>
        <li>
          <strong>Proof results:</strong> the type of proof (note, photo, video
          or recording), any note you write, a short description of what the
          proof showed, and the result. We don&apos;t store the photos, videos or
          still pictures you send as proof. See{" "}
          <a href="#ai-verification">Recordings &amp; AI Checks</a>.
        </li>
        <li>
          <strong>Friends:</strong> who you&apos;re connected to, and requests
          you send or receive. We also keep a one-way hash of your email address
          so people who already have it can find you from their contacts.
        </li>
        <li>
          <strong>Posts:</strong> if you post a recording to your friends, we
          store the timelapse, a still picture from it, the task&apos;s title and
          length, and any note you add. See <a href="#social">Friends</a>.
        </li>
        <li>
          <strong>Likes and comments:</strong> the posts you like and the
          comments you write.
        </li>
        <li>
          <strong>Pacts:</strong> who a pact was with, when it started and ended,
          and when each of you finished a task.
        </li>
        <li>
          <strong>Reports and blocks:</strong> posts and comments you report, and people you block.
        </li>
        <li>
          <strong>Setup answers:</strong> the choices you make when you first
          set up Drift, such as which tasks to start with.
        </li>
        <li>
          <strong>Subscription status:</strong> whether you have a subscription
          and when it renews. Apple handles payment; we never receive your card
          details.
        </li>
        <li>
          <strong>Usage events and device information:</strong> events such as
          app opened, day planned, task started or completed, and screens viewed,
          plus how many apps you chose to block (never which ones), your iOS
          version and app version. These are stored in our own database, not
          with a third-party analytics or advertising service.
        </li>
        <li>
          <strong>Notification token and app language:</strong> so we can send
          you notifications you&apos;ve allowed, in your language.
        </li>
        <li>
          <strong>Hashed IP address:</strong> only when you redeem a code, to
          stop abuse.
        </li>
        <li>
          <strong>Support messages and feedback</strong> you send us.
        </li>
        <li>
          <strong>Research participant ID:</strong> only if you redeem an
          access code for a research study that asks for one.
        </li>
      </ul>
      <p>
        Child accounts collect much less. See{" "}
        <a href="#family">Family Plan &amp; Children</a>.
      </p>
    </section>

    <section id="on-device">
      <h2>What Stays on Your Device</h2>
      <ul>
        <li>
          <strong>Your recordings:</strong> when you record yourself working,
          the timelapse is made and kept on your iPhone. It leaves your phone only
          if you post it to your friends or share it yourself. You can delete it in the app at any time.
        </li>
        <li>
          <strong>Blocked apps:</strong> Apple&apos;s Screen Time system gives
          Drift anonymous tokens for the apps you pick. We can&apos;t see which
          apps they are, and we don&apos;t see which apps you use.
        </li>
        <li>
          <strong>Motion:</strong> the camera uses it to tell which way up your
          phone is. It isn&apos;t stored or sent.
        </li>
        <li>
          <strong>Contacts:</strong> if you choose to find friends from your
          contacts, email addresses are converted into one-way hashes on your
          phone. Only the hashes are sent, to check for matching Drift
          accounts, and they aren&apos;t stored.
        </li>
      </ul>
      <p>
        Drift doesn&apos;t record sound. The microphone permission exists only
        because a camera component we use requires it. Drift doesn&apos;t use
        your location, calendar or Health data.
      </p>
    </section>

    <section id="how-we-use">
      <h2>How We Use Information</h2>
      <ul>
        <li>To run Drift: track tasks, earned time and blocking</li>
        <li>To check proof of finished tasks with AI (personal accounts)</li>
        <li>To connect you with friends you add, and show them what you post</li>
        <li>To screen posts and comments and act on reports</li>
        <li>To send notifications you&apos;ve allowed</li>
        <li>To understand how the app is used and fix problems</li>
        <li>To prevent fraud and abuse</li>
        <li>To comply with legal obligations</li>
      </ul>
      <p>We don&apos;t use your information for advertising.</p>
    </section>

    <section id="ai-verification">
      <h2>Recordings &amp; AI Checks</h2>
      <p>
        On personal accounts, Drift uses OpenAI&apos;s API to check that a task
        was done. What we send depends on the proof you choose:
      </p>
      <ul>
        <li>
          <strong>A recording of you working:</strong> up to five still pictures
          taken from it. The timelapse itself is not uploaded for this check.
        </li>
        <li>
          <strong>A photo:</strong> the photo.
        </li>
        <li>
          <strong>A short video:</strong> a few still pictures taken from it. The
          video itself is not uploaded.
        </li>
        <li>
          <strong>A written note:</strong> what you wrote.
        </li>
      </ul>
      <p>
        The task&apos;s title and length go with it. Everything passes through our
        server to OpenAI for the check. Recording is optional: you can always use
        a plain timer and another kind of proof.
      </p>
      <p>
        If you post a recording to your friends, three still pictures from it, the
        task&apos;s title and your note are also sent to OpenAI to screen for
        content we don&apos;t allow. The timelapse isn&apos;t sent to OpenAI. The text of a
        comment you write is sent to OpenAI for the same screening.
      </p>
      <p>
        We don&apos;t keep the pictures used to check a task. We keep the result and a short written
        description of what they showed. Under OpenAI&apos;s API terms, this data
        isn&apos;t used to train their models, and they may hold it for up to 30
        days to check for abuse. We don&apos;t use facial recognition. Please avoid
        filming other people.
      </p>
      <p>
        AI can make mistakes; if you think a decision was wrong, contact us. AI
        checks are never used for child accounts.
      </p>
    </section>

    <section id="social">
      <h2>Friends</h2>
      <p>
        Friends you add can see your username, profile photo, and how much screen
        time you earned and used today. They
        can&apos;t see your tasks, your proof or your recordings unless you post
        or share one.
      </p>

      <h3>Posts</h3>
      <p>
        Nothing is posted automatically. When you choose to post a recording, your
        current friends can see the timelapse, its task title and length, and your
        note, along with your username and photo. They may get a notification
        with the task title. People you add later can see your
        earlier posts too. Posts are never public. You can delete a post at any
        time, which removes the video and picture from our storage.
      </p>

      <h3>Likes and comments</h3>
      <p>
        Anyone who can see a post can see who commented on it, what they wrote,
        and how many people liked it. That can include friends of the person who
        posted it who aren&apos;t your friends. We tell the person who posted it when
        someone comments. You can take back a like, delete your own comments, and
        delete any comment on your own posts.
      </p>
      <p>
        You can report a post or a comment, remove a friend or block someone from the app. A
        report is reviewed by us, and we may look at the post or comment to do that. We
        don&apos;t tell the other person who reported them, or that you blocked
        them.
      </p>

      <h3>Pacts</h3>
      <p>
        In a pact, you and a friend keep your chosen apps locked until you&apos;ve
        each finished a task. Your friend can see that you joined, whether
        you&apos;ve finished, and if you leave. They can&apos;t see which task it
        was or which apps you block.
      </p>

      <h3>Finding you</h3>
      <p>
        People can find you by typing your exact username, or from their contacts
        if they have the email address you use for Drift. You can remove a friend
        at any time.
      </p>
    </section>

    <section id="family">
      <h2>Family Plan &amp; Children</h2>
      <p>
        The Family plan lets a parent or guardian set tasks for their children
        and approve them before screen time unlocks. Children, including
        children under 13, can use Drift only through a parent&apos;s Family
        plan.
      </p>

      <h3>A parent agrees first</h3>
      <p>
        A parent creates their own Drift account, chooses a Family plan, reads our
        notice in the app and agrees to it. Until then, the private family code
        doesn&apos;t work and no child can join. Apple processes the Family
        purchase and notifies the account holder, and that purchase together with
        the agreement is how we confirm an adult is giving permission. We record
        when a parent agreed and to which version of the notice.
      </p>
      <p>
        A child then joins by entering the family code on their own iPhone.
        Children don&apos;t create an email address or password, and never see a
        payment screen.
      </p>

      <h3>What we collect from a child account</h3>
      <ul>
        <li>The name entered when joining (we recommend a first name or nickname)</li>
        <li>An automatically generated username and account ID</li>
        <li>Tasks their parent assigns, and whether each one is done, approved or sent back</li>
        <li>Their screen-time balance, minutes used on blocked apps (not which apps), and the app categories their parent allows</li>
        <li>App requests they type, such as the name of an app they&apos;d like to use</li>
        <li>A notification token and app language, so their phone can get alerts</li>
      </ul>
      <p>
        We don&apos;t collect a child&apos;s email, phone number, photos, videos,
        recordings, birthday, location, contacts or calendar. We don&apos;t
        collect usage events from child accounts. Nothing a child does is sent to
        OpenAI, and child accounts don&apos;t have friends, posts,
        comments or pacts.
      </p>

      <h3>Who can see it</h3>
      <p>
        A child&apos;s information is visible to the parent who owns the family
        and to the child. It isn&apos;t shown to other users, used for
        advertising, or sold. Only the providers that store it (Supabase) and
        deliver notifications (Expo and Apple) process it for us.
      </p>

      <h3>Parents&apos; rights</h3>
      <p>In the parent&apos;s Drift app, a parent can at any time:</p>
      <ul>
        <li>
          <strong>Review</strong> what we hold about each child: tap{" "}
          <strong>Data</strong> next to their name
        </li>
        <li>
          <strong>Delete</strong> a child&apos;s data from the same screen
        </li>
        <li>
          <strong>Withdraw consent</strong> in Profile, which deletes every
          child&apos;s data and stops any more being collected
        </li>
      </ul>
      <p>
        You can also email <Mail /> from the address on the parent account. We may
        ask a few questions to confirm you&apos;re the parent before we act.
        Deleting a child&apos;s information ends their access to Drift.
      </p>
      <p>
        If you believe a child under 13 is using a personal account rather than a
        Family plan, contact us and we&apos;ll delete it.
      </p>
    </section>

    <section id="data-sharing">
      <h2>Service Providers</h2>
      <p>
        We don&apos;t sell or rent personal information, and we don&apos;t
        share it with advertisers or data brokers. We share it only with
        providers that help us run Drift, and only for that purpose:
      </p>
      <ul>
        <li>
          <strong>Supabase:</strong> database, accounts and file storage
          (United States)
        </li>
        <li>
          <strong>OpenAI:</strong> checking proof of finished tasks and screening
          posts and comments (personal accounts only)
        </li>
        <li>
          <strong>Apple and RevenueCat:</strong> subscriptions and payments
        </li>
        <li>
          <strong>Expo and Apple:</strong> delivering push notifications
        </li>
        <li>
          <strong>Google:</strong> sign-in, if you choose Google
        </li>
        <li>
          <strong>Resend:</strong> account emails such as password resets, and
          messages sent from this website&apos;s forms
        </li>
        <li>
          <strong>Cloudflare:</strong> hosting this website
        </li>
      </ul>
      <p>
        We may also disclose information when required by law, or to protect
        the safety and rights of our users and others.
      </p>
    </section>

    <section id="data-retention">
      <h2>Data Retention &amp; Deletion</h2>
      <ul>
        <li>
          <strong>Your account and what you create:</strong> until you delete
          your account
        </li>
        <li>
          <strong>Posts:</strong> until you delete them or your account. The video
          and picture are removed from storage; the title and note are hidden and
          erased with your account.
        </li>
        <li>
          <strong>Comments and likes:</strong> until you delete your account or the
          person who posted deletes theirs. A comment you delete is hidden from
          everyone straight away and erased with your account.
        </li>
        <li>
          <strong>Usage events:</strong> 13 months
        </li>
        <li>
          <strong>Records of AI checks:</strong> 90 days. The result and short
          description stay on the task.
        </li>
        <li>
          <strong>Notification tokens:</strong> 9 months after your device last
          checks in
        </li>
        <li>
          <strong>A child&apos;s data:</strong> until a parent deletes it, removes
          the child, withdraws consent or deletes their own account, and
          automatically after 18 months with no activity
        </li>
        <li>
          <strong>Subscription records:</strong> as long as billing, tax and
          dispute rules require
        </li>
      </ul>
      <p>
        You can delete your account from Profile in the app. This permanently
        erases your profile, photo, posts, comments, likes, pacts, tasks, history, friendships and usage events,
        and any children in your family. Recordings on that phone are deleted
        too. Copies may remain in backups for a
        limited time before they&apos;re overwritten.
      </p>
      <p>
        Deleting your account doesn&apos;t cancel an Apple subscription. Cancel it
        in your iPhone&apos;s Settings, under your name, then Subscriptions.
      </p>
    </section>

    <section id="your-choices">
      <h2>Your Choices &amp; Rights</h2>
      <ul>
        <li>Edit your username and profile photo in the app</li>
        <li>Use Drift without recording yourself, and delete any recording you&apos;ve made</li>
        <li>Post nothing, delete any post or comment, and report or block people</li>
        <li>Turn camera, photos, contacts, motion or notification access off in iOS Settings</li>
        <li>Delete your account in the app</li>
        <li>
          Ask for a copy of your data, a correction, or deletion by emailing{" "}
          <Mail />
        </li>
      </ul>
      <p>
        Depending on where you live (for example the EU, UK or California), you
        may have additional rights over your data. Email us to use them; we
        won&apos;t treat you differently for doing so.
      </p>
    </section>

    <section id="security">
      <h2>Security</h2>
      <p>
        Data is encrypted in transit and at rest with our hosting provider.
        Access rules in our database stop one account from reading another account&apos;s
        data. The exceptions are a parent seeing their own children&apos;s
        information, and friends seeing what&apos;s listed under{" "}
        <a href="#social">Friends</a>. Your sign-in session is stored encrypted on
        your phone. No system is perfectly secure, but we work to protect your
        information and will notify you if a breach affects you, as the law
        requires.
      </p>
    </section>

    <section id="older-versions">
      <h2>Older App Versions</h2>
      <p>
        Versions before 2.0 had features we&apos;ve since removed: Lockbox, Sleep
        Guard, challenges, and task suggestions from your calendar and saved
        places. If you still use an older version, these work on your device:
        motion, NFC tags, calendar events and locations are not uploaded, except
        for tasks you choose to keep. Challenges you send are stored with your
        account, and older versions may send a task&apos;s title and length to
        OpenAI to estimate how much time it&apos;s worth. Updating to 2.0 turns off
        saved-place detection.
      </p>
    </section>

    <section id="website">
      <h2>This Website</h2>
      <p>
        driftproductivity.com doesn&apos;t have accounts or logins. We use two
        tools to understand how people use the site:
      </p>
      <ul>
        <li>
          <strong>Cloudflare Web Analytics</strong> counts visits without
          cookies and without tracking you across sites.
        </li>
        <li>
          <strong>Google Analytics</strong>, loaded through Google Tag Manager,
          sets cookies (their names start with &quot;_ga&quot;) to tell visits
          apart. It sends Google information such as the pages you view, links
          you click, how far you scroll, how you found us, your browser and
          device type, and your approximate location.
        </li>
      </ul>
      <p>
        You can block or delete these cookies in your browser settings, or
        install Google&apos;s{" "}
        <a href="https://tools.google.com/dlpage/gaoptout">
          Analytics opt-out add-on
        </a>
        . The site works the same without them. Google explains how it handles
        this data in{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          its own policy
        </a>
        . These tools run on this website only, not in the Drift app.
      </p>
      <p>
        If you use the Contact
        or Partner form, what you type is sent through our server (Supabase) and
        emailed to us by Resend, so we can reply.
      </p>
    </section>

    <section id="changes">
      <h2>Changes</h2>
      <p>
        If we make a material change, we&apos;ll update this page and the date at
        the top. If a change affects how we handle children&apos;s
        information, we&apos;ll notify parents before it takes effect.
      </p>
    </section>

    <section id="contact">
      <h2>Contact Us</h2>
      <p>
        Questions about this policy, your data, or your child&apos;s data? Email{" "}
        <Mail />.
      </p>
    </section>
  </LegalPageLayout>
);

export default PrivacyPage;
