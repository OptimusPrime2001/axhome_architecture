import DuluxLogo from "@assets/partners/dulux.png";
import JotunLogo from "@assets/partners/jotun.png";
import KatocoLogo from "@assets/partners/katoco.png";
import XingFaLogo from "@assets/partners/xingfa.png";
import { ScrollReveal } from "@components/animate-ui";
import { Container } from "@components/ui";
import { Marquee } from "@components/ui/marquee";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import styles from "./PartnersSection.module.scss";

type PartnersSectionProps = object;
const PARTNERS_AXHOME = [
  {
    id: "pn-dulux",
    alt: "partner-dulux",
    img: DuluxLogo,
    link: "https://www.dulux.vn/",
  },
  {
    id: "pn-jotun",
    alt: "partner-jotun",
    img: JotunLogo,
    link: "https://www.jotun.com/vn-vi/decorative",
  },
  {
    id: "pn-katoco",
    alt: "partner-katoco",
    img: KatocoLogo,
    link: "https://www.scgvietnam.vn/",
  },
  {
    id: "pn-xingfa",
    alt: "partner-xingfa",
    img: XingFaLogo,
    link: "https://katoco.com.vn/",
  },
] as const;
export const PartnersSection: React.FC<PartnersSectionProps> = () => {
  return (
    <div className={styles.parterns_section_wrapper}>
      <Container>
        {/* Header canh giữa, 768px (Figma node 1:1865) */}
        <ScrollReveal>
          <div className={styles.header}>
            <h2 id="testimonials-section-heading" className={styles.title}>
              Đối tác đồng hành
            </h2>
            <p className={styles.lead}>
              Chúng tôi chọn lọc và đồng hành cùng những thương hiệu vật liệu
              chuẩn mực, kiến tạo nên giá trị bền vững cho từng công trình.
            </p>
          </div>
        </ScrollReveal>
      </Container>
      <ScrollReveal delay={0.1}>
        <div className={styles.marqueeContainer}>
          <Marquee pauseOnHover repeat={2} className={styles.marqueeRow}>
            {PARTNERS_AXHOME.map((partner) => (
              <div key={partner.id}>
                <Link href={partner.link}>
                  <Image
                    src={partner.img}
                    alt={partner.alt}
                    height={100}
                    className={styles.partner_logo}
                  />
                </Link>
              </div>
            ))}
          </Marquee>
        </div>
      </ScrollReveal>
    </div>
  );
};
