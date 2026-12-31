import type { SiteLocale } from '@/lib/siteLocale';
import { localizedPath } from '@/lib/siteLocale';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type PrivacyStatementContentProps = {
  locale: SiteLocale;
};

export default function PrivacyStatementContent({
  locale,
}: PrivacyStatementContentProps) {
  const isGerman = locale === 'de';

  return (
    <main className="min-h-screen bg-gray-950 text-gray-50">
      <article className="max-w-3xl mx-auto px-6 lg:px-8 py-16 md:py-24 hyphens-auto wrap-break-word">
        <Link
          href={localizedPath(locale, '/')}
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          {isGerman ? 'Zurück zur Startseite' : 'Back to Home'}
        </Link>

        <header className="mt-8 mb-10">
          <p className="text-amber-400 font-mono text-sm tracking-wider uppercase mb-3">
            {isGerman ? 'Rechtliches' : 'Legal'}
          </p>
          <h1 className="hyphens-auto wrap-break-word text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {isGerman ? 'Datenschutzerklärung' : 'Privacy Statement'}
          </h1>
        </header>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '1. Allgemeine Hinweise' : '1. General Information'}
            </h2>
            {isGerman ? (
              <>
                <p>
                  Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit deinen
                  personenbezogenen Daten passiert, wenn du diese Website besuchst.
                </p>
                <p>
                  Personenbezogene Daten sind alle Daten, mit denen du persönlich identifiziert
                  werden kannst. Die Datenverarbeitung auf dieser Website erfolgt durch den unten
                  genannten Websitebetreiber.
                </p>
              </>
            ) : (
              <>
                <p>
                  The following information provides an overview of what happens to your personal data
                  when you visit this website. Personal data means any information that can identify
                  you personally.
                </p>
                <p>
                  Data processing on this website is carried out by the website operator listed below.
                </p>
              </>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '2. Verantwortliche Stelle' : '2. Responsible Entity'}
            </h2>
            <p>Georgios Avenidis</p>
            <p>Berliner Strasse 235</p>
            <p>65205 Wiesbaden</p>
            <p>{isGerman ? 'Deutschland' : 'Germany'}</p>
            <p>{isGerman ? 'Telefon' : 'Phone'}: +49 (0) 173 4625411</p>
            <p>
              {isGerman ? 'E-Mail' : 'Email'}:{' '}
              <a
                href="mailto:info@georgevalandis.com"
                className="text-amber-300 hover:text-amber-200 transition-colors"
              >
                info@georgevalandis.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">3. Hosting</h2>
            <p>
              {isGerman
                ? 'Diese Website wird bei ALL-INKL.COM - Neue Medien Münnich, Inh. René Münnich, Hauptstraße 68, 02742 Friedersdorf, Deutschland, gehostet.'
                : 'This website is hosted by ALL-INKL.COM - Neue Medien Münnich, Inh. René Münnich, Hauptstraße 68, 02742 Friedersdorf, Germany.'}
            </p>
            <p>
              {isGerman ? 'Angaben des Anbieters:' : 'Provider details:'}{' '}
              <a
                href="https://all-inkl.com/datenschutzinformationen/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-amber-200 transition-colors"
              >
                https://all-inkl.com/datenschutzinformationen/
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '4. Erhebung von Daten' : '4. How Data Is Collected'}
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              {isGerman ? (
                <>
                  <li>Daten, die du selbst übermittelst, zum Beispiel per E-Mail.</li>
                  <li>
                    Technische Daten, die automatisch erfasst werden, etwa Browsertyp,
                    Betriebssystem, Uhrzeit des Zugriffs, Referrer und IP-Adresse in Server-Logfiles.
                  </li>
                  <li>
                    Nur mit deiner Einwilligung: Seitenaufrufe, Referrer-Quellen, Länder, Browser-
                    und Geräteinformationen sowie technische Leistungsdaten über Cloudflare Web
                    Analytics.
                  </li>
                </>
              ) : (
                <>
                  <li>Data you submit yourself, for example by email.</li>
                  <li>
                    Technical data collected automatically, such as browser type, operating system,
                    access time, referrer, and IP address (server log files).
                  </li>
                  <li>
                    Only with your consent: page views, referrer sources, countries, browser/device
                    information, and performance data through Cloudflare Web Analytics.
                  </li>
                </>
              )}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '5. Zwecke und Rechtsgrundlagen' : '5. Purposes and Legal Bases'}
            </h2>
            <p>
              {isGerman
                ? 'Personenbezogene Daten werden verarbeitet, um:'
                : 'Personal data is processed to:'}
            </p>
            <ul className="list-disc pl-6 space-y-2">
              {isGerman ? (
                <>
                  <li>die Website bereitzustellen und abzusichern,</li>
                  <li>mit deiner Einwilligung die Nutzung und technische Leistung der Website auszuwerten,</li>
                  <li>Anfragen zu beantworten,</li>
                  <li>deine Auswahl zur Webanalyse zu speichern und nachweisen zu können.</li>
                </>
              ) : (
                <>
                  <li>Provide and secure the website.</li>
                  <li>Measure website usage and technical performance, with your consent.</li>
                  <li>Respond to inquiries.</li>
                  <li>Remember and be able to document your analytics choice.</li>
                </>
              )}
            </ul>
            <p>
              {isGerman
                ? 'Die Verarbeitung erfolgt auf Grundlage der jeweils einschlägigen Rechtsgrundlagen, insbesondere Art. 6 Abs. 1 lit. a, b, c und f DSGVO.'
                : 'Processing is carried out under applicable legal bases, in particular Art. 6 para. 1 lit. a, b, c, and f GDPR depending on the case.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman
                ? '6. Cookies und ähnliche Technologien'
                : '6. Cookies and Similar Technologies'}
            </h2>
            {isGerman ? (
              <>
                <p>
                  Diese Website verwendet keine Analyse- oder Marketing-Cookies und keine Werbe- oder
                  Marketing-Tracker. Die in Abschnitt 7 beschriebene Webanalyse wird erst geladen,
                  wenn du sie erlaubst.
                </p>
                <p>
                  Wenn du im Cookie-Hinweis „Erlauben“ oder „Ablehnen“ wählst, speichert die Website
                  das notwendige Erstanbieter-Cookie <code>gv_cookie_notice_*</code>. Es enthält nur
                  die Version des Hinweises und deine Auswahl und wird bis zu 180 Tage gespeichert.
                  Die Hauptseite und die Landingpages der einzelnen Apps fragen getrennt.
                </p>
                <p>
                  Hast du die Analyse in einer früheren Fassung dieser Website deaktiviert, gilt das
                  dafür gesetzte Cookie <code>gv_analytics_optout</code> bis zu seinem Ablauf weiter
                  als Ablehnung.
                </p>
                <p>
                  Du kannst deine Auswahl jederzeit über den Button &quot;Cookie-Information&quot;
                  ändern. Die notwendigen Cookies werden auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG
                  eingesetzt, damit du nicht bei jedem Seitenaufruf neu gefragt wirst.
                </p>
                <p>
                  Deine Auswahl wird auf dem Server protokolliert: eine zufällige Nummer, Zeitpunkt,
                  Auswahl, Version des Hinweises, Geltungsbereich, Seitenadresse ohne
                  angehängte Parameter, Sprache, User-Agent und ein gesalzener Hash deiner IP-Adresse. Rechtsgrundlage ist Art. 6
                  Abs. 1 lit. f DSGVO; das berechtigte Interesse ist, deine Auswahl nachweisen zu
                  können. Einträge, die älter als 180 Tage sind, werden gelöscht, sobald das nächste
                  Mal jemand eine Auswahl trifft.
                </p>
              </>
            ) : (
              <>
                <p>
                  This website does not use analytics or marketing cookies and no advertising or
                  marketing trackers. The web analytics described in Section 7 loads only if you
                  allow it.
                </p>
                <p>
                  When you choose &quot;Allow&quot; or &quot;Decline&quot; in the cookie notice, the website
                  stores the necessary first-party cookie <code>gv_cookie_notice_*</code>. It contains
                  only the notice version and your choice and is kept for up to 180 days. The main
                  website and the landing pages of the individual apps ask separately.
                </p>
                <p>
                  If you disabled analytics in an earlier version of this website, the cookie{' '}
                  <code>gv_analytics_optout</code> set at that time continues to count as a refusal
                  until it expires.
                </p>
                <p>
                  You can change your choice at any time with the &quot;Cookie Information&quot; button.
                  The necessary cookies are used under Section 25(2) no. 2 TDDDG so that you are not
                  asked again on every page view.
                </p>
                <p>
                  Your choice is logged on the server: a random number, time, choice, notice version,
                  scope, page address without added parameters, language, user agent, and a salted hash of your IP
                  address. The legal basis is Article 6(1)(f) GDPR; the legitimate interest is being
                  able to document your choice. Entries older than 180 days are deleted the next time any
                  visitor makes a choice.
                </p>
              </>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '7. Webanalyse mit Cloudflare Web Analytics' : '7. Web Analytics with Cloudflare Web Analytics'}
            </h2>
            {isGerman ? (
              <>
                <p>
                  Wenn du im Cookie-Hinweis &quot;Erlauben&quot; wählst, nutzt diese Website Cloudflare Web
                  Analytics, einen Dienst der Cloudflare, Inc., zur zusammengefassten Auswertung von
                  Seitenaufrufen, Referrer-Quellen, Ländern, Browser- und Geräteinformationen sowie
                  technischen Leistungsdaten wie Ladezeiten. Vor deiner Auswahl und nach
                  &quot;Ablehnen&quot; wird nichts von Cloudflare geladen.
                </p>
                <p>
                  Beim Laden wird technisch bedingt deine IP-Adresse an Cloudflare übertragen. Nach
                  Angaben von Cloudflare verwendet Web Analytics keine Cookies oder Local Storage,
                  kein Fingerprinting und kein Cross-Site-Tracking einzelner Endnutzer. Wir setzen
                  keine eigenen Nutzer-, Besucher- oder Geräte-IDs ein und erstellen keine
                  Nutzerprofile.
                </p>
                <p>
                  In der manuellen Einbindung wird der Beacon von{' '}
                  <code>static.cloudflareinsights.com</code> geladen und übermittelt Messdaten an
                  Cloudflare. Anbieter ist Cloudflare, Inc., 101 Townsend Street, San Francisco, CA
                  94107, USA. Die Daten können in den USA verarbeitet werden.
                  Cloudflare ist nach eigenen Angaben nach dem EU-US Data Privacy Framework zertifiziert
                  (Art. 45 DSGVO). Fällt diese Grundlage weg, gelten laut Vertrag die
                  Standardvertragsklauseln der EU-Kommission (Art. 46 DSGVO). Weitere Informationen findest du in der{' '}
                  <a
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Datenschutzerklärung von Cloudflare
                  </a>{' '}
                  und im{' '}
                  <a
                    href="https://www.cloudflare.com/cloudflare-customer-dpa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Data Processing Addendum
                  </a>
                  .
                </p>
                <p>
                  Rechtsgrundlage ist deine Einwilligung nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1
                  lit. a DSGVO.
                </p>
                <p>
                  Du kannst die Einwilligung jederzeit über den Button &quot;Cookie-Information&quot; und
                  dort &quot;Ablehnen&quot; mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der
                  bis dahin erfolgten Verarbeitung bleibt unberührt; bereits übermittelte Messdaten
                  werden dadurch nicht nachträglich gelöscht.
                </p>
              </>
            ) : (
              <>
                <p>
                  If you choose &quot;Allow&quot; in the cookie notice, this website uses Cloudflare Web
                  Analytics, a service provided by Cloudflare, Inc., to measure page views, referrer
                  sources, countries, browser and device information, and technical performance data
                  such as load times in aggregate. Nothing is loaded from Cloudflare before you choose
                  or after &quot;Decline&quot;.
                </p>
                <p>
                  Loading it technically transmits your IP address to Cloudflare. According to
                  Cloudflare, Web Analytics does not use cookies or Local Storage, does not fingerprint
                  visitors, and does not track individual end users across websites. We do not use our
                  own user, visitor, or device IDs and do not create user profiles.
                </p>
                <p>
                  With the manual integration used here, the beacon is loaded from{' '}
                  <code>static.cloudflareinsights.com</code> and measurement data is sent to
                  Cloudflare. The provider is Cloudflare, Inc., 101 Townsend Street, San Francisco,
                  CA 94107, USA. Data may be processed in the USA. Cloudflare states that it is
                  certified under the EU-U.S. Data Privacy Framework (Article 45 GDPR). If that basis
                  lapses, its contract provides for the EU Standard Contractual Clauses (Article 46
                  GDPR). Further information is available in Cloudflare’s{' '}
                  <a
                    href="https://www.cloudflare.com/privacypolicy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href="https://www.cloudflare.com/cloudflare-customer-dpa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Data Processing Addendum
                  </a>
                  .
                </p>
                <p>
                  The legal basis is your consent under Section 25(1) TDDDG and Article 6(1)(a) GDPR.
                </p>
                <p>
                  You can withdraw your consent at any time with effect for the future through the
                  &quot;Cookie Information&quot; button and &quot;Decline&quot;. This does not affect the
                  lawfulness of processing carried out before the withdrawal and does not
                  retroactively delete measurement data already transmitted.
                </p>
              </>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">8. Social Media</h2>
            <p>
              {isGerman
                ? 'Diese Website enthält Links zu sozialen Netzwerken wie X, Instagram, Threads, TikTok und Bluesky. Beim bloßen Aufruf dieser Website wird über diese Links keine Verbindung zu den jeweiligen Anbietern hergestellt. Erst wenn du einen Link öffnest, gelten die Datenschutzbedingungen des jeweiligen Anbieters.'
                : 'This website contains links to social networks such as X, Instagram, Threads, TikTok, and Bluesky. Merely opening this website does not create a connection to those providers through the links. Their privacy terms apply only after you open a link.'}
            </p>
            <p className="mt-4">
              {isGerman
                ? 'Auf der Seite „Setup“ verlinke ich Produkte bei Amazon.de über das Amazon-Partnerprogramm (Amazon Europe Core S.à r.l.). Die Links sind reine Textlinks: Beim Aufruf dieser Website werden dafür keine Daten an Amazon übertragen und keine Cookies gesetzt. Erst wenn du einen Link öffnest, verarbeitet Amazon auf amazon.de Daten und kann über die Partner-ID in der URL Käufe meinem Partnerkonto zuordnen. Es gilt dann die Datenschutzerklärung von Amazon.'
                : 'On the “Setup” page I link to products on Amazon.de through the Amazon Associates program (Amazon Europe Core S.à r.l.). These are plain text links: opening this website sends no data to Amazon and sets no cookies for them. Only when you open a link does Amazon process data on amazon.de and may attribute purchases to my associate account via the partner ID in the URL. Amazon’s privacy notice then applies.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '9. Newsletter „After Work“' : '9. “After Work” Newsletter'}
            </h2>
            {isGerman ? (
              <>
                <p>
                  Wenn du dich für den Newsletter „After Work“ anmeldest, verarbeiten wir deine
                  E-Mail-Adresse sowie die mit Anmeldung und Bestätigung verbundenen Nachweisdaten,
                  um dir redaktionelle Nachrichten aus George Valandis’ Indie-App-Developer-Alltag
                  zu senden. Die Anmeldung erfolgt über ein Formular auf dieser Website. Erst beim
                  Absenden wird deine E-Mail-Adresse direkt an MailerLite übermittelt; vorher lädt die
                  Website keine Skripte von MailerLite und legt keine Einträge von MailerLite in deinem
                  Browser ab.
                </p>
                <p>
                  Die Verarbeitung erfolgt auf Grundlage deiner Einwilligung nach Art. 6 Abs. 1 lit. a
                  DSGVO. Die Einwilligung wird durch das Absenden des eindeutig beschrifteten Buttons
                  „Abonnieren“ bzw. „Subscribe“ erteilt; dieser Anmeldevorgang wird serverseitig als{' '}
                  <span className="font-mono text-sm">signup_requested</span>-Ereignis mit Zeitstempel
                  protokolliert. Wir verwenden zusätzlich ein Double-Opt-in-Verfahren. Die
                  Bestätigungsnachricht dient ausschließlich der Bestätigung der Anmeldung. Du kannst
                  die Einwilligung jederzeit über den Abmeldelink in jeder Ausgabe widerrufen; die
                  Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt. Alternativ
                  kannst du den Widerruf an die im Impressum genannte Kontaktadresse richten; die
                  E-Mail-Adresse wird dann zur Zuordnung im Newsletter-System verwendet.
                </p>
                <p>
                  MailerLite Limited, 88 Harcourt Street, Dublin 2, D02 DK18, Irland, verarbeitet die
                  Newsletterdaten in unserem Auftrag. Die Verarbeitung wird durch die aktuellen
                  Vertrags- und Datenschutzdokumente von MailerLite einschließlich des{' '}
                  <a
                    href="https://www.mailerlite.com/legal/data-processing-agreement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Data Processing Addendum
                  </a>{' '}
                  geregelt. MailerLite kann Unterauftragsverarbeiter einsetzen und beschreibt in seinen
                  aktuellen Anbieterinformationen die dafür vorgesehenen Schutzmechanismen.
                </p>
                <p>
                  Für den Nachweis der Einwilligung werden der serverseitig protokollierte
                  Absendevorgang sowie Ereignisse aus MailerLite über signaturgesicherte Webhooks
                  verarbeitet. Das getrennte Protokoll enthält keinen Klartext der E-Mail-Adresse,
                  sondern einen gesicherten E-Mail-Hash, die MailerLite-
                  Abonnenten-ID, Statusänderungen, Zeitpunkte, gegebenenfalls einen gesalzenen
                  Hash der Opt-in-IP sowie die verwendeten Formular- und
                  Datenschutzerklärungsversionen. Double-Opt-in-Bestätigung, Abmeldung und manuelle
                  Widerrufe werden als getrennte Ereignisse gespeichert. Die Hashes bleiben
                  personenbezogen und werden nicht für Marketing verwendet.
                </p>
                <p>
                  Für den ersten Versand ist kein Öffnungs-Tracking vorgesehen. MailerLite kann
                  technische Zustell-, Bounce-, Abmelde- und gegebenenfalls Klickdaten verarbeiten;
                  die konkreten Kampagneneinstellungen werden vor einem Versand geprüft. Die
                  Newsletterdaten werden grundsätzlich bis zur Abmeldung verarbeitet. Nach einem
                  Widerruf wird der Versand beendet. Begrenzte Nachweis- oder Sperrlistendaten können
                  darüber hinaus so lange gespeichert werden, wie dies zur Dokumentation der
                  Einwilligung, zur Vermeidung einer erneuten ungewollten Anmeldung, zur Erfüllung
                  gesetzlicher Pflichten oder zur Rechtsverteidigung erforderlich ist. Eine pauschale
                  feste Frist wird dafür nicht festgelegt.
                </p>
                <p>
                  Weitere Informationen zum Anbieter findest du in der{' '}
                  <a
                    href="https://www.mailerlite.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Datenschutzerklärung von MailerLite
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  If you subscribe to the “After Work” newsletter, we process your email address and
                  the evidence connected with the sign-up and confirmation in order to send editorial
                  notes from George Valandis’ indie app development life. You subscribe through a form
                  on this website. Your email address is sent directly to MailerLite only when you
                  submit it; before that, the website loads no MailerLite scripts and stores no
                  MailerLite entries in your browser.
                </p>
                <p>
                  Processing is based on your consent under Article 6(1)(a) GDPR. Consent is given by
                  submitting the clearly labelled “Subscribe” button; that sign-up action is recorded
                  server-side as a <span className="font-mono text-sm">signup_requested</span> event
                  with a timestamp. We also use a double opt-in process. The confirmation message is
                  used only to confirm the subscription. You can withdraw your consent at any time
                  through the unsubscribe link in every issue; this does not affect the lawfulness of
                  processing before the withdrawal. You can also send the withdrawal to the contact
                  address stated in the imprint; the email address is then used to locate the
                  newsletter record.
                </p>
                <p>
                  MailerLite Limited, 88 Harcourt Street, Dublin 2, D02 DK18, Ireland, processes
                  newsletter data on our behalf. The processing is governed by MailerLite’s current
                  contractual and privacy documents, including its{' '}
                  <a
                    href="https://www.mailerlite.com/legal/data-processing-agreement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Data Processing Addendum
                  </a>
                  . MailerLite may use sub-processors and describes the safeguards for such processing
                  in its current provider information.
                </p>
                <p>
                  To document consent, we process the server-side sign-up action and events received
                  from MailerLite through signature-protected webhooks. The separate log does not
                  contain the email address in plain text; it stores a protected email HMAC, the MailerLite
                  subscriber ID, status changes, timestamps, where supplied a salted hash of the
                  opt-in IP, and the form and Privacy Statement versions in use. Double-opt-in
                  confirmation, unsubscribe events, and manual withdrawals are stored as separate
                  events. The hashes remain personal data and are not used for marketing.
                </p>
                <p>
                  Open tracking is not planned for the first send. MailerLite may process technical
                  delivery, bounce, unsubscribe, and, where applicable, click data; the concrete
                  campaign settings are checked before sending. Newsletter data is generally processed
                  until you unsubscribe. After withdrawal, sending stops. Limited suppression or
                  consent-evidence data may be retained afterwards only as long as necessary to
                  document consent, prevent an unwanted re-subscription, comply with legal obligations,
                  or defend legal claims. No single fixed period is applied to all such records.
                </p>
                <p>
                  For more information, see MailerLite’s{' '}
                  <a
                    href="https://www.mailerlite.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-amber-200 transition-colors underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
              </>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '10. Datenschutz in den Apps' : '10. Privacy in the Apps'}
            </h2>
            {isGerman ? (
              <p>
                Diese Datenschutzerklärung gilt für die Hauptwebsite georgevalandis.com. Einzelne
                Apps können zusätzliche Dienste verwenden. GlanceAway bietet beispielsweise nach
                dem Abbruch einer aktiven Timer-Session freiwillig einen von Tally
                gehosteten Feedback-Fragebogen an. Die Hauptwebsite sendet keine Antworten an
                Tally. Einzelheiten stehen in der jeweiligen{' '}
                <Link
                  href="/apps/glanceaway/privacy/"
                  className="text-amber-300 hover:text-amber-200 transition-colors underline"
                >
                  App-Datenschutzerklärung
                </Link>
                .
              </p>
            ) : (
              <p>
                This Privacy Statement applies to the main georgevalandis.com website. Individual
                apps may use additional services. For example, after an active timer session is
                cancelled, GlanceAway may offer a voluntary feedback survey hosted by
                Tally. The main website does not send survey answers to Tally. Details are provided
                in the relevant{' '}
                <Link
                  href="/apps/glanceaway/privacy/"
                  className="text-amber-300 hover:text-amber-200 transition-colors underline"
                >
                  app privacy policy
                </Link>
                .
              </p>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '11. Deine Rechte' : '11. Your Rights'}
            </h2>
            <p>
              {isGerman
                ? 'Nach der DSGVO hast du insbesondere das Recht auf:'
                : 'Under GDPR, you have the right to:'}
            </p>
            <ul className="list-disc pl-6 space-y-2">
              {isGerman ? (
                <>
                  <li>Auskunft über deine gespeicherten personenbezogenen Daten,</li>
                  <li>Berichtigung oder Löschung,</li>
                  <li>Einschränkung der Verarbeitung,</li>
                  <li>Widerspruch gegen die Verarbeitung in bestimmten Fällen,</li>
                  <li>Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft,</li>
                  <li>Datenübertragbarkeit, soweit anwendbar,</li>
                  <li>Beschwerde bei einer Aufsichtsbehörde.</li>
                </>
              ) : (
                <>
                  <li>Access your stored personal data.</li>
                  <li>Request correction or deletion.</li>
                  <li>Restrict processing.</li>
                  <li>Object to processing in specific cases.</li>
                  <li>Withdraw consent with effect for the future.</li>
                  <li>Data portability where applicable.</li>
                  <li>Lodge a complaint with a supervisory authority.</li>
                </>
              )}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '12. Kontaktanfragen' : '12. Contact Requests'}
            </h2>
            <p>
              {isGerman
                ? 'Wenn du uns per E-Mail oder Telefon kontaktierst, werden deine Anfrage und die damit verbundenen personenbezogenen Daten zum Zweck der Bearbeitung gespeichert und nicht ohne Rechtsgrundlage weitergegeben.'
                : 'If you contact us by email or phone, your inquiry and related personal data are stored for processing your request and are not shared without legal basis.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '13. Speicherdauer' : '13. Storage Duration'}
            </h2>
            <p>
              {isGerman
                ? 'Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Zweck oder gesetzliche Aufbewahrungspflichten erforderlich ist.'
                : 'Personal data is stored only as long as required for the processing purpose or legal retention obligations.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              {isGerman ? '14. Sicherheit' : '14. Security'}
            </h2>
            <p>
              {isGerman
                ? 'Diese Website nutzt SSL- bzw. TLS-Verschlüsselung zum Schutz übertragener Inhalte.'
                : 'This website uses SSL/TLS encryption to protect transmitted content.'}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
