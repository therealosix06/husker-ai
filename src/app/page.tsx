"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Button, IconButton, TextField } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import styles from "./page.module.css";

const linkedIn = "https://www.linkedin.com/company/140533915/";
const steps = [
  { number: "01", title: "Scan", text: "Point a smartphone camera at a pile of cocoa pod husks.", image: "/assets/App_pics/Scanning-2.jpeg" },
  { number: "02", title: "Grade", text: "AI classifies husks by visual condition and quality in seconds.", image: "/assets/App_pics/Scanned_result-3.jpeg" },
  { number: "03", title: "Value", text: "See an estimated price based on the grade and current market value.", image: "/assets/App_pics/List_husks-5.jpeg" },
  { number: "04", title: "Sell", text: "Connect with aggregators and feed manufacturers through the marketplace.", image: "/assets/App_pics/Sellers_page-9.jpeg" },
];

const team = [
  { name: "Frank Adu Gyare", role: "Co-founder & AI/ML Lead", image: "/assets/Team/Frank.jpeg", linkedin: "https://www.linkedin.com/in/frank-agyare-141269334" },
  { name: "Caleb Antwi", role: "Co-founder & Head of UI/UX Design", image: "/assets/Team/Caleb.jpeg", linkedin: "https://www.linkedin.com/in/calebantwi1" },
  { name: "Wilhelmina Adjah", role: "Head of Marketing, Research & Partnerships", image: "/assets/Team/Mina.jpeg", linkedin: "https://www.linkedin.com/in/wilhelmina-adjah-261219330" },
  { name: "Ayinomba Elijah", role: "Head of Engineering", image: "/assets/Team/Elijah.jpeg", linkedin: null },
  { name: "Joseph Amankwah", role: "Head of Digital Experience", image: "/assets/Team/Joseph.jpeg", linkedin: "https://www.linkedin.com/in/joseph-amankwah-3a646926a" },
];

function Reveal({ children, className = "" }: Readonly<{ children: React.ReactNode; className?: string }>) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function Counter({ value }: Readonly<{ value: number }>) {
  const [count, setCount] = useState(0);
  const [ref, setRef] = useState<HTMLSpanElement | null>(null);
  const inView = useInView({ current: ref }, { once: true });
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const frame = (now: number) => {
      const progress = Math.min((now - start) / 1200, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [inView, value]);
  return <span ref={setRef}>{count.toLocaleString()}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [typedPhrase, setTypedPhrase] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const navItems = [["About", "about"], ["Product", "product"], ["Impact", "impact"], ["Team", "team"], ["Contact", "contact"]];
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    const phrase = "AI x Agriculture x Impact";
    let index = 0;
    const typingTimer = window.setInterval(() => {
      index += 1;
      setTypedPhrase(phrase.slice(0, index));
      if (index === phrase.length) window.clearInterval(typingTimer);
    }, 42);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearInterval(typingTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("sending");
    const form = event.currentTarget;
    try {
      const response = await fetch("https://formspree.io/f/xjybdlqr", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) {
        setFormStatus("error");
        return;
      }
      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  };
  return (
    <div className={styles.page}>
      <header className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : ""}`}><a href="#top" className={styles.brand}><Image src="/assets/Brand/husker logo (1).png" alt="Husker AI" width={172} height={62} priority /></a><nav className={`${styles.navLinks} ${menuOpen ? styles.navOpen : ""}`} aria-label="Main navigation">{navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className={styles.navSocial} href={linkedIn} target="_blank" rel="noopener noreferrer" aria-label="Husker AI on LinkedIn"><LinkedInIcon /></a></nav><IconButton className={styles.menuButton} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <CloseIcon /> : <MenuIcon />}</IconButton></header>
      <main id="top">
        <section className={styles.hero}><motion.div className={styles.heroCopy} initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .15, ease: [0.22, 1, 0.36, 1] }}><div className={styles.heroEyebrow}><p className={styles.eyebrow}>GHANA · COCOA · AI</p><span className={styles.typedPhrase} aria-label="AI by agriculture by impact">{typedPhrase}<span className={styles.typingCursor} aria-hidden="true">|</span></span></div><h1>Turning cocoa waste into <em>farmer income.</em></h1><p className={styles.heroLead}>Husker AI uses artificial intelligence to help Ghanaian cocoa farmers <span className={styles.heroPhrase}>scan, grade, and sell</span> cocoa pod husks.</p><div className={styles.heroActions}><Button href="#product" variant="contained" className={styles.primaryButton} endIcon={<ArrowOutwardIcon />}>Learn more</Button><Button href="#contact" variant="outlined" className={styles.outlineButton}>Get in touch</Button></div></motion.div><motion.div className={`${styles.heroImage} ${styles.heroImageDesktop}`} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}><Image src="/assets/Farm_photos/farm_pic-3.jpg" alt="Cocoa farmers working among cocoa pods in Ghana" fill priority sizes="(max-width: 800px) 100vw, 55vw" /><div className={styles.heroCaption}>From the farm, for the farm <span>↗</span></div></motion.div><motion.div className={`${styles.heroImage} ${styles.heroImageMobile}`} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}><Image src="/assets/Farm_photos/farm_image-2.jpg" alt="Cocoa farmers standing in a Ghanaian cocoa grove" fill sizes="100vw" /><div className={styles.heroCaption}>From the farm, for the farm <span>↗</span></div></motion.div><div className={styles.heroStamp}><span>858,720</span><small>tonnes of cocoa pod husks<br />generated in Ghana yearly</small></div></section>
        <section className={styles.problem} id="about"><Reveal><p className={styles.eyebrow}>01 / THE OPPORTUNITY</p><h2>A problem hidden<br /><i>in plain sight.</i></h2></Reveal><div className={styles.problemGrid}><Reveal className={styles.problemText}><p>Ghana generates 858,720 tonnes of cocoa pod husks every year. Over 90% is burned or left to rot — polluting the very farms that produced it.</p><p>At the same time, livestock farmers spend 60 to 70% of their entire production budget on feed, making local meat so expensive that Ghana imports over 80% of its chicken. The waste and the problem exist side by side. Nobody had connected them. <strong>Until now.</strong></p></Reveal><Reveal className={styles.problemImage}><Image src="/assets/Farm_photos/Cocoa-pod-husk-pile-on-farmers-field.webp" alt="A pile of discarded cocoa pod husks on a farm" fill sizes="(max-width: 800px) 100vw, 35vw" /></Reveal><div className={styles.bigStat}><span><Counter value={858720} /></span><small>tonnes wasted<br />annually</small></div><div className={styles.statRail}><div><strong>800,000</strong><span>farming households affected</span></div><div><strong>60–70%</strong><span>of livestock costs is feed</span></div></div></div></section>
        <section className={styles.product} id="product"><div className={styles.sectionHead}><Reveal><p className={styles.eyebrow}>02 / THE PRODUCT</p><h2>Waste becomes<br /><i>worth something.</i></h2></Reveal><Reveal><p className={styles.sectionIntro}>A simple mobile platform that gives farmers a clear path from what is left behind to what can be earned.</p></Reveal></div><div className={styles.productFlow}><div className={styles.stepList}>{steps.map((step, index) => <button type="button" className={`${styles.step} ${activeStep === index ? styles.stepActive : ""}`} key={step.number} onClick={() => setActiveStep(index)}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p><div className={styles.stepThumb}><Image src={step.image} alt="" fill sizes="90px" /></div></div><ArrowOutwardIcon /></button>)}</div><div className={styles.phoneWrap}><div className={styles.phone}><div className={styles.phoneSpeaker} /><AnimatePresence mode="wait"><motion.div key={steps[activeStep].image} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: .5 }} className={styles.phoneScreen}><Image src={steps[activeStep].image} alt={`${steps[activeStep].title} screen in the Husker AI app`} fill sizes="(max-width: 800px) 70vw, 380px" /></motion.div></AnimatePresence></div></div></div><Reveal className={styles.demo}><div><p className={styles.eyebrow}>SEE IT IN ACTION</p><h3>From scan to market.</h3><p>Watch the Husker AI app turn a pile of husks into a product with a price and a buyer.</p></div><div className={styles.videoFrame}><video controls preload="metadata" poster="/assets/App_pics/Dashboard-1.jpeg"><source src="/assets/App_pics/App_demo_video_new.mp4" type="video/mp4" /><track kind="captions" src="/assets/App_pics/App_demo_video.vtt" srcLang="en" label="English" default />Your browser does not support the video tag.</video></div></Reveal><Reveal className={styles.closing}><p>No extra land.<br />No extra labour.<br /><em>Just income from waste that was earning nothing.</em></p></Reveal></section>
        <section className={styles.impact} id="impact"><Reveal><p className={styles.eyebrow}>03 / THE IMPACT</p><h2>The impact we are<br /><i>building toward.</i></h2></Reveal><div className={styles.impactGrid}>{[["GH¢2,000–4,000", "estimated additional income per farming household per season"], ["30–40%", "potential reduction in livestock feed costs"], ["800,000+", "cocoa farming households who could benefit"], ["$50–80M", "potential annual CPH feed market value in Ghana"]].map(([value, label]) => <Reveal key={value} className={styles.impactStat}><strong>{value}</strong><span>{label}</span></Reveal>)}</div><div className={styles.award}><Image src="/assets/Achievements/HUSKER_AI_NEW_CERT.jpeg" alt="Husker AI Certificate of Commendation" width={240} height={480} /><div><p>Top 3 — Ghana AI Summit<br />Innovation Challenge 2025</p><span>Certificate of Commendation</span></div></div></section>
        <section className={styles.about}><div className={styles.aboutImage}><Image src="/assets/Farm_photos/farm_image-2.jpg" alt="A Ghanaian cocoa farmer in a cocoa grove" fill sizes="(max-width: 800px) 100vw, 45vw" /></div><Reveal className={styles.aboutCopy}><p className={styles.eyebrow}>04 / WHO WE ARE</p><h2>Built where the<br /><i>cocoa grows.</i></h2><p>Husker AI was founded at <strong>KNUST</strong>, Kumasi — at the heart of Ghana&apos;s cocoa belt. What started as a competition idea became a mission: to give Ghana&apos;s cocoa farmers the tools to earn from every part of the cocoa fruit, not just the beans.</p><p>We are engineers, designers, and researchers building at the intersection of artificial intelligence and African agriculture.</p></Reveal></section>
        <section className={styles.team} id="team"><Reveal><p className={styles.eyebrow}>05 / THE TEAM</p><h2>People close to<br /><i>the problem.</i></h2></Reveal><div className={styles.teamGrid}>{team.map(({ name, role, image, linkedin }, index) => <Reveal key={name} className={`${styles.person} ${index === 0 ? styles.personLead : ""}`}><div className={styles.personImage}><Image src={image} alt={name} fill sizes="(max-width: 800px) 90vw, 220px" /></div><h3>{name}</h3><p>{role}</p>{linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`} className={styles.linkedinButton}><LinkedInIcon /></a>}</Reveal>)}</div></section>
        <section className={styles.contact} id="contact"><div><p className={styles.eyebrow}>06 / START A CONVERSATION</p><h2>Let&apos;s grow<br /><i>something better.</i></h2><p>Whether you are a farmer, investor, researcher, or partner — we would love to hear from you.</p><a href={linkedIn} target="_blank" rel="noopener noreferrer" className={styles.linkedin}><LinkedInIcon /> Connect with us on LinkedIn <ArrowOutwardIcon /></a></div><form className={styles.form} onSubmit={handleSubmit}><TextField name="name" label="Name" variant="standard" required fullWidth /><TextField name="email" label="Email" type="email" variant="standard" required fullWidth /><TextField name="message" label="Message" variant="standard" multiline rows={4} required fullWidth /><Button type="submit" className={styles.primaryButton} endIcon={<ArrowOutwardIcon />} disabled={formStatus === "sending"}>{formStatus === "sending" ? "Sending..." : "Send message"}</Button>{formStatus === "success" && <p className={styles.formSuccess} role="status">Thanks — your message has been sent. We&apos;ll be in touch.</p>}{formStatus === "error" && <p className={styles.formError} role="alert">Something went wrong. Please try again or contact us on LinkedIn.</p>}</form></section>
      </main>
      <footer className={styles.footer}><div><Image src="/assets/Brand/husker logo (1).png" alt="Husker AI" width={150} height={54} /><p>Turning cocoa waste into farmer income through AI.</p></div><div className={styles.footerLinks}>{["About", "Product", "Impact", "Team", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}<a href={linkedIn} target="_blank" rel="noopener noreferrer"><LinkedInIcon /> LinkedIn</a></div><small>© 2026 Husker AI. All rights reserved.</small></footer>
    </div>
  );
}
