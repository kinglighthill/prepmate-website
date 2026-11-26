import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ExploreScreens from "../components/ExploreScreens";
import Testimonials from "../components/Testimonials";
import DownloadButton from "../components/DownloadButton";
import HeroDownload from "../components/HeroDownload";
import FeaturesSection from "../components/FeaturesSection";
import { PlatformLinks } from "../components/StoreGrid";
import SubjectLinks from "../components/SubjectLinks";
import JambSeoContent, { JAMB_FAQS, JAMB_SUBJECTS } from "../components/JambSeoContent";
import InlineCta from "../components/InlineCta";
import WindowsDownload from "../components/WindowsDownload";
import InstallerLink from "../components/InstallerLink";
import JsonLd from "../components/JsonLd";
import { DOWNLOAD_LINKS, CORE_FEATURES } from "../data";
import {
  breadcrumbJsonLd,
  makeMetadata,
  softwareApplicationJsonLd,
} from "../seo";
import seo from "../components/SeoContent.module.css";
import styles from "../jamb-cbt-practice-download/download.module.css";

const description =
  "Prepmate JAMB CBT Practice Software works offline and Contains up to date JAMB Past Questions and Answers, Notes, Novels and Syllabus. Click the button below to download";

const FEATURES = [
  "Up-to-date past and modelled questions",
  ...CORE_FEATURES,
  "CBT practice interface",
  "Built-in timer feature",
  "Concise study notes on various subjects",
  "Detailed results breakdown",
  "Built-in Syllabus",
  "JAMB and Literature Novels",
  "CBT mode, Study mode, Mock mode, and Game mode",
  "Runs on Windows PCs and laptops (64-bit)",
  "Available for MacBook and iMac on macOS",
  "Works fully offline after installation",
];

// PC-specific copy for the shared JAMB prose block. The heading and body name
// PC / laptop / computer, Windows and macOS so the page matches those searches.
const PC_PARAGRAPHS = [
  "Prepmate has a dedicated JAMB CBT practice software for PC and laptop. It installs on Windows computers (Windows 10 and Windows 11, 64-bit) and on Mac computers such as the MacBook Air, MacBook Pro and iMac running macOS, so you can prepare for JAMB UTME with real past questions on the same kind of device you will use in the exam hall. Prefer your phone? Prepmate is also available on Android and iOS.",
  "The Unified Tertiary Matriculation Examination (UTME), conducted by the Joint Admissions and Matriculation Board (JAMB), is fully computer based. Practising on a desktop computer or laptop, with a keyboard, mouse and full-size screen, is the closest you can get to the real JAMB CBT centre. Prepmate recreates that experience with a timed CBT interface, question navigation and an end-of-test result breakdown.",
  "Once installed, the JAMB CBT software works offline on your PC or laptop. You do not need data or Wi-Fi to answer past questions, take full mock exams, read study notes, open the JAMB syllabus or read the recommended novel, which makes it ideal for homes, schools and tutorial centres with unreliable internet.",
  "Prepmate is one app across every device: use the PC and laptop version for full, exam-style CBT sessions at your desk, and the Android or iPhone app to revise on the go. Each device is activated separately, so you can choose the platforms that suit you.",
];

const PC_FAQS = [
  {
    q: "Is there a JAMB CBT software for PC and laptop?",
    a: "Yes. Prepmate has a JAMB CBT practice software for PC and laptop. You can download it for Windows computers and for Mac computers (MacBook and iMac) on macOS, and practise real JAMB past questions in a CBT interface similar to the actual exam. Prepmate is also available as a mobile app on Android and iOS.",
  },
  {
    q: "Is Prepmate only available on PC?",
    a: "No. Prepmate runs on Windows and macOS computers, and also on Android phones and tablets (Google Play) and on iPhone and iPad (App Store). Use the Other platforms button on this page to get the version for your device.",
  },
  {
    q: "Does the JAMB CBT software work on Windows 10 and Windows 11?",
    a: "Yes. Prepmate runs on 64-bit (x64) desktop computers and laptops with Windows 10 version 1809 or later, or Windows 11. Get it free from the Microsoft Store using the button on this page. If your PC can't use the Microsoft Store, download the installer (.exe) instead.",
  },
  {
    q: "Is there a JAMB CBT software for Mac (macOS)?",
    a: "Yes. Prepmate is available for macOS on MacBook Air, MacBook Pro, iMac and other Mac computers. Download it from the Mac App Store using the macOS button on this page.",
  },
  {
    q: "How do I install the JAMB CBT software on my laptop?",
    a: "On a Windows laptop or PC, click Download for Windows to open Prepmate in the Microsoft Store, click Get or Install, then open Prepmate from the Start menu. On a Mac, click Download for macOS, install Prepmate from the Mac App Store and open it from Launchpad or Applications.",
  },
  {
    q: "Does the JAMB CBT software for PC work offline?",
    a: "Yes. After you install Prepmate and download your JAMB content, the software works completely offline on your computer. You can practise past questions, take timed mock exams and read notes without an internet connection.",
  },
  {
    q: "Why practise JAMB CBT on a computer instead of a phone?",
    a: "The real JAMB UTME is taken on a desktop computer. Practising on a PC or laptop gets you used to the screen size, reading long passages and answering with a mouse and keyboard under time pressure, so there are no surprises on exam day.",
  },
  {
    q: "Can I use one activation on my phone and my PC?",
    a: "No. Each Prepmate activation is for one exam on one platform and one device. To unlock JAMB content on your Windows PC or Mac you need an activation for that platform, separate from the one on your Android phone or iPhone.",
  },
  {
    q: "Is the JAMB CBT software for PC free to download?",
    a: "Yes. Prepmate is free to download and install on Windows and macOS. You can start practising straight away; some premium JAMB content may require activation.",
  },
];

const WINDOWS_STORE_STEPS = [
  "Click Get it from Microsoft above. The Microsoft Store opens on the Prepmate page.",
  "Click Get (or Install) and wait for it to finish.",
  "Open Prepmate from the Start menu and log in.",
  "Download your JAMB subjects once, then practise offline anytime.",
];

const WINDOWS_INSTALLER_STEPS = [
  "Open the downloaded file (prepmate-x86_64.exe).",
  "If Windows shows \"Windows protected your PC\", click More info, then Run anyway.",
  "Follow the setup steps, then open Prepmate from the Start menu or desktop shortcut and log in.",
];

const MAC_STEPS = [
  "Click Download for macOS (or choose macOS under Other platforms) to open Prepmate on the Mac App Store.",
  "Click Get, then Install.",
  "Open Prepmate from Launchpad or the Applications folder and sign in.",
  "Download your JAMB subjects once, then practise offline anytime.",
];

export const metadata: Metadata = makeMetadata({
  title: "Download Offline JAMB CBT Software for PC",
  description,
  path: "/jamb-cbt-practice-software-download",
  keywords: [
    "download JAMB CBT software",
    "offline JAMB CBT software for PC",
    "JAMB CBT software for Windows",
    "UTME practice software download",
    "JAMB CBT software for PC",
    "JAMB CBT software for laptop",
    "JAMB CBT software for computer",
    "JAMB CBT software for Windows 10",
    "JAMB CBT software for Windows 11",
    "JAMB CBT software for Mac",
    "JAMB CBT software for macOS",
    "JAMB CBT app for PC download",
    "offline JAMB CBT practice on laptop",
  ],
});

export default function JambCbtPracticeSoftwareDownloadPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "Download Offline JAMB CBT Software",
              path: "/jamb-cbt-practice-software-download",
            },
          ]),
          softwareApplicationJsonLd({
            name: "Prepmate Offline JAMB CBT Software",
            description,
            path: "/jamb-cbt-practice-software-download",
            downloadUrl: DOWNLOAD_LINKS.windows,
            operatingSystem: "Windows 10, Windows 11, macOS, Android, iOS",
            featureList: FEATURES,
          }),
        ]}
      />
      <Navbar />

      <section className={`page-hero ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <span className="tag">UTME 2027</span>

          <h1 className="h1">Download Offline JAMB CBT Software</h1>
          <p className={`body-lg ${styles.lead}`}>{description}</p>
          <p className={styles.platformNote}>
            For PC &amp; laptop: Windows 10, Windows 11 and macOS. Also on Android and iOS.
          </p>

          <div className={styles.heroActions}>
            <HeroDownload />
            <PlatformLinks />
          </div>
        </div>

        <div className={styles.slider}>
          <ExploreScreens variant="compact" deviceMode="desktop" />
          <DownloadButton />
        </div>
      </section>

      <div className={`container ${styles.body}`}>
        <FeaturesSection
          features={FEATURES}
          portraitSrc="/images/jamb/students-jamb-cbt-computer-lab.webp"
          portraitAlt="Students practising JAMB CBT on desktop computers in a school computer lab"
        />

        <JambSeoContent
          heading="Prepare for JAMB UTME with real past questions on PC/Laptop"
          paragraphs={PC_PARAGRAPHS}
          subjectsIntro={`The PC and laptop version covers JAMB past questions and answers across all ${JAMB_SUBJECTS.length} UTME subjects:`}
          faqHeading="JAMB CBT Software for PC: Frequently Asked Questions"
          faqs={[...PC_FAQS, ...JAMB_FAQS]}
        >
          <InlineCta
            title="Practise JAMB CBT on your PC or laptop today"
            text="Free to download for Windows and macOS. Need it on your phone? Pick Android or iOS under Other platforms."
          />

          <section className={seo.prose} aria-labelledby="pc-install">
            <h2 id="pc-install" className="h2">
              How to install the JAMB CBT software on your PC or laptop
            </h2>
            <h3 id="install-windows">On a Windows PC or laptop</h3>
            <p>
              Install Prepmate from the Microsoft Store. It&apos;s free, safe (no
              &ldquo;unknown publisher&rdquo; warning) and keeps Prepmate up to date
              automatically.
            </p>
            <WindowsDownload />
            <ol className={seo.steps}>
              {WINDOWS_STORE_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <h3 id="windows-installer">Can&apos;t use the Microsoft Store?</h3>
            <p>
              Some school and office PCs don&apos;t have the Microsoft Store, or block it.{" "}
              <InstallerLink placement="install_steps">Download the installer (.exe)</InstallerLink>{" "}
              instead, then:
            </p>
            <ol className={seo.steps}>
              {WINDOWS_INSTALLER_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <h3>On a Mac (MacBook or iMac)</h3>
            <ol className={seo.steps}>
              {MAC_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <h3>What you need</h3>
            <ul className={`${seo.subjectList} ${seo.checkList}`}>
              <li>
                A 64-bit (x64) PC or laptop with Windows 10 version 1809 or later, or
                Windows 11. On Windows, Prepmate is published by Veracone Technologies Ltd.
              </li>
              <li>Or a Mac on macOS</li>
              <li>Internet only for the first download and sign-in</li>
              <li>Free storage space for your JAMB subjects</li>
            </ul>
          </section>
        </JambSeoContent>

        <InlineCta
          title="Ready to ace JAMB UTME?"
          text="Download Prepmate for your computer and start practising real JAMB past questions offline."
        />

        <SubjectLinks examSlug="jamb" />

        <Testimonials />
      </div>

      <Footer />
    </main>
  );
}
