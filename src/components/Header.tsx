import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO, NAV_GROUPS, type NavGroup } from '../data/siteData';

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const location = useLocation();

  const renderDesktopLink = (group: NavGroup) => {
    const hasChildren = Boolean(group.children && group.children.length > 0);
    const isActive = group.to && location.pathname === group.to;
    const label = group.label.charAt(0) + group.label.slice(1).toLowerCase();

    return (
      <div
        key={group.id}
        className="relative"
        onMouseEnter={() => setHoveredGroup(group.id)}
        onMouseLeave={() => setHoveredGroup(null)}
      >
        {group.to ? (
          <Link
            to={group.to}
            className={`px-2 2xl:px-3 py-2 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
              isActive ? 'text-[#8b2c80]' : 'text-[#110e13] hover:text-[#8b2c80]'
            }`}
          >
            {label}
          </Link>
        ) : (
          <button
            type="button"
            className="flex items-center gap-0.5 px-2 2xl:px-3 py-2 text-[12.5px] font-semibold text-[#110e13] hover:text-[#8b2c80] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{label}</span>
            <ChevronDown className="w-3 h-3 stroke-[1.5] opacity-60" />
          </button>
        )}

        {hasChildren && hoveredGroup === group.id && (
          <div
            className={`absolute top-full left-0 z-50 bg-white border border-purple-100 shadow-lg rounded-xl py-2 mt-0.5 ${
              (group.children?.length ?? 0) > 8 ? 'w-64 max-h-96 overflow-y-auto' : 'w-52'
            }`}
          >
            {group.children!.map((child) => (
              <Link
                key={child.label}
                to={child.to}
                onClick={() => setHoveredGroup(null)}
                className="block px-4 py-2 text-[13px] font-medium text-[#1f1922] hover:bg-[#fcf2fa] hover:text-[#8b2c80] transition-colors"
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-9 h-9 rounded-lg brand-gradient text-white flex items-center justify-center font-display text-lg tracking-tight shadow-xs">
            MA
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-semibold text-[#221b24] tracking-tight">
              M A Skin &amp; Hair
            </span>
            <span className="block text-[11px] text-[#7c7180]">
              Superspeciality Clinic · Raipur
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {NAV_GROUPS.filter((g) => g.id !== 'home').map(renderDesktopLink)}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={CLINIC_INFO.phoneHref}
            className="hidden 2xl:flex items-center gap-1.5 text-xs font-medium text-[#5c544e] hover:text-[#1c1917] transition-colors tabular-nums"
          >
            <span className="w-2 h-2 rounded-full bg-[#2e6f5e]" aria-hidden="true" />
            <Phone className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>

          <Link
            to="/appointment"
            className="inline-flex items-center gap-1.5 brand-gradient brand-gradient-hover text-white text-xs font-medium px-3.5 py-2 rounded-lg transition-all whitespace-nowrap shadow-xs"
          >
            <span>Book consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className="xl:hidden p-2 rounded-lg text-[#1c1917] hover:bg-stone-900/5 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-stone-900/8 bg-[#faf8f5] max-h-[80vh] overflow-y-auto">
          <div className="px-5 py-4 space-y-1">
            {NAV_GROUPS.map((group) => {
              const hasChildren = Boolean(group.children && group.children.length > 0);
              const isExpanded = openMobileGroup === group.id;
              const label = group.label.charAt(0) + group.label.slice(1).toLowerCase();
              return (
                <div key={group.id} className="border-b border-stone-900/6 last:border-0">
                  {group.to ? (
                    <Link
                      to={group.to}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2.5 text-sm font-medium text-[#1c1917]"
                    >
                      {label}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setOpenMobileGroup(isExpanded ? null : group.id)}
                        className="w-full flex items-center justify-between py-2.5 text-sm font-medium text-[#1c1917]"
                      >
                        <span>{label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#8a817a] transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {hasChildren && isExpanded && (
                        <div className="pl-3 pb-2 space-y-1">
                          {group.children!.map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1.5 text-[13px] text-[#5c544e] hover:text-[#5e2348]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}

            <div className="pt-4 flex flex-col gap-2">
              <Link
                to="/appointment"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center bg-[#5e2348] text-white text-sm font-medium py-2.5 rounded-lg"
              >
                Book consultation
              </Link>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center border border-stone-900/15 text-[#1c1917] text-sm font-medium py-2.5 rounded-lg"
              >
                WhatsApp clinic
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
