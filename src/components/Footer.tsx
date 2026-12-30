import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from './SocialIcons';
import { CLINIC_INFO } from '../data/siteData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#301638] text-[#e7dce6] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg brand-gradient text-white flex items-center justify-center font-display text-lg">
                MA
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  M A Skin &amp; Hair Superspeciality Clinic
                </p>
                <p className="text-xs text-[#a89f97]">Raipur, Chhattisgarh</p>
              </div>
            </div>
            <p className="text-sm text-[#a89f97] leading-relaxed max-w-sm">
              Evidence-based medical dermatology, trichology, US-FDA approved laser procedures, and
              aesthetic surgery led by Dr. Manoj Agarwala (MBBS, MD — CMC Vellore).
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { href: 'https://www.facebook.com', label: 'Facebook', Icon: FacebookIcon },
                { href: 'https://twitter.com', label: 'Twitter', Icon: TwitterIcon },
                { href: 'https://instagram.com', label: 'Instagram', Icon: InstagramIcon },
                { href: 'https://linkedin.com', label: 'LinkedIn', Icon: LinkedinIcon },
                { href: 'https://youtube.com', label: 'YouTube', Icon: YoutubeIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-white/12 text-[#a89f97] hover:text-white hover:border-white/30 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-medium text-white uppercase tracking-wider">Practice</h4>
            <ul className="space-y-2 text-sm text-[#a89f97]">
              <li>
                <Link to="/about-us" className="hover:text-white transition-colors">
                  About Dr. Agarwala
                </Link>
              </li>
              <li>
                <Link to="/vision-mission" className="hover:text-white transition-colors">
                  Vision &amp; Mission
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-white transition-colors">
                  Why M A Clinic
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Clinical Gallery
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-medium text-white uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-[#a89f97]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#a89f97] shrink-0 mt-0.5 stroke-[1.5]" />
                <a
                  href={CLINIC_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {CLINIC_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#a89f97] shrink-0 stroke-[1.5]" />
                <span className="tabular-nums">
                  <a href={CLINIC_INFO.phoneHref} className="hover:text-white">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  {' · '}
                  <a href={CLINIC_INFO.mobileHref} className="hover:text-white">
                    {CLINIC_INFO.mobileDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#a89f97] shrink-0 stroke-[1.5]" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Map */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-medium text-white uppercase tracking-wider">Clinic Hours &amp; Map</h4>
            <ul className="space-y-2.5 text-sm text-[#a89f97]">
              {CLINIC_INFO.workingHours.map((w) => (
                <li key={w.days} className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 shrink-0 mt-0.5 stroke-[1.5]" />
                  <div>
                    <p className="text-white font-medium">{w.days}</p>
                    <p className="text-xs text-[#a89f97] tabular-nums">{w.hours}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="rounded-lg overflow-hidden border border-white/10 h-28 bg-[#24102b]">
              <iframe
                title="M A Skin & Hair Clinic Raipur Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=81.608%2C21.238%2C81.628%2C21.254&layer=mapnik&marker=21.246%2C81.618"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
            <div className="pt-1">
              <Link
                to="/appointment"
                className="inline-block bg-[#df3b78] hover:bg-[#c52d66] text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors"
              >
                Schedule a visit
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 space-y-4 text-xs text-[#8a817a]">
          <p className="leading-relaxed">
            <strong className="text-[#c7bfb7]">Medical Disclaimer:</strong> The content on this
            website (www.maskinclinic.in) is solely for educating and creating awareness about
            dermatology. It is not a substitute for a professional dermatologist&apos;s consultation
            or prescription. Clinical outcomes vary by individual skin and hair condition.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 pr-16 border-t border-white/8">
            <p>&copy; 2026 M A Skin Clinic. All rights reserved.</p>
            <p>Raipur, Chhattisgarh</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
