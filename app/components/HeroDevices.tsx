import Image from "next/image";
import { IMG } from "../data";
import LaptopFrame from "./LaptopFrame";
import styles from "./HeroDevices.module.css";

/**
 * Product shot built from real screenshots: the CSS laptop with the desktop
 * dashboard, and a taller framed phone (mobile home screen) standing in front
 * of the right part of the laptop screen. `priority` preloads both screens
 * when this is the page's LCP.
 */
export default function HeroDevices({
  priority = false,
  className = "",
}: {
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`${styles.devices} ${className}`}>
      <LaptopFrame className={styles.laptop}>
        <Image
          src={IMG.screen1}
          alt="Prepmate dashboard on a laptop"
          fill
          priority={priority}
          sizes="(max-width: 809px) 70vw, 620px"
          className={styles.screen}
        />
      </LaptopFrame>

      <div className={styles.phone}>
        <div className={styles.phoneScreen}>
          <Image
            src={IMG.screenMobileHome}
            alt="Prepmate home screen on a phone"
            fill
            priority={priority}
            sizes="(max-width: 809px) 26vw, 240px"
            className={styles.screen}
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.frame} src={IMG.phoneFrame} alt="" width={364} height={735} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.camera} src={IMG.phoneCamera} alt="" width={81} height={24} />
      </div>
    </div>
  );
}
