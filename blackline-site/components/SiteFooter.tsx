import { contactEmail } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer id="contact">
      <div className="wrap foot">
        <span className="fbrand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/blackline-mark.png" alt="Blackline logomark" /> ©{" "}
          {new Date().getFullYear()} Blackline Business Solutions
        </span>
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        <span>
          <a href="#">Privacy</a> · <a href="#">Terms</a>
        </span>
      </div>
    </footer>
  );
}
