import { DOWNLOAD_LINKS, FAQS } from "../data";
import { POST_UTME_EXAMS, postUtmePath } from "../postUtme";
import { allExamSlugs, getExam, subjectsForExam } from "../pseo";
import { DEFAULT_DESCRIPTION, SITE_NAME, absoluteUrl } from "../seo";

// /llms.txt: a plain-text map of the site for AI answer engines (llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const examSections = allExamSlugs().map((slug) => {
    const exam = getExam(slug)!;
    const subjects = subjectsForExam(slug)
      .map((s) => `- [${exam.name} ${s.name}](${absoluteUrl(`/${slug}/${s.slug}`)})`)
      .join("\n");
    return `## ${exam.name} subjects\n\n- [All ${exam.name} subjects](${absoluteUrl(`/${slug}`)})\n${subjects}`;
  });

  const body = `# ${SITE_NAME}

> ${DEFAULT_DESCRIPTION}

Prepmate is made by Veracone Technologies Ltd. in Nigeria. It helps students prepare for JAMB UTME (CBT), WAEC WASSCE and Post UTME exams with past questions and answers, practice by topic, AI explanations, timed CBT and mock modes, study notes, the syllabus and recommended Literature novels. Content works offline after download and updates inside the app without an app update.

## Download

- [Android (Google Play)](${DOWNLOAD_LINKS.googlePlay})
- [iPhone (App Store)](${DOWNLOAD_LINKS.appStore})
- [Windows PC and laptop (Microsoft Store)](${DOWNLOAD_LINKS.windows})
- [Windows installer (.exe), for PCs without the Microsoft Store](${DOWNLOAD_LINKS.windowsInstaller})
- [macOS (Mac App Store)](${DOWNLOAD_LINKS.mac})

## Key pages

- [Home](${absoluteUrl("/")}): overview of the Prepmate app
- [JAMB CBT Practice App](${absoluteUrl("/jamb-cbt-practice")}): JAMB UTME CBT practice on Android and iPhone
- [JAMB CBT Software for PC](${absoluteUrl("/jamb-cbt-practice-software-download")}): offline JAMB CBT software for Windows and macOS
- [WAEC / WASSCE Past Questions](${absoluteUrl("/wassce-past-questions-answers")}): WAEC past questions and answers
- [Exams](${absoluteUrl("/exams")}): every exam Prepmate supports
- [CBT Software for Schools](${absoluteUrl("/cbt-for-schools")}): Venlearn CBT for schools and learning centres
- [Prepmate Partner](${absoluteUrl("/partner")}): earn by reselling Prepmate activation PINs

## Post UTME exams

${POST_UTME_EXAMS.map((e) => `- [${e.abbr} Post UTME (${e.fullName})](${absoluteUrl(postUtmePath(e.slug))})`).join("\n")}

${examSections.join("\n\n")}

## FAQ

${FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Contact

- Email: info@veracone.com
- Phone: +2348107993604
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
