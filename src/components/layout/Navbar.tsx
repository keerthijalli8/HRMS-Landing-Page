import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, ROLE_PORTALS } from '../../data';
import { useScrolled } from '../../hooks/useScrolled';
import type { NavDropdownGroup, NavDropdownItem, RolePortalId, ThemeMode } from '../../types/landing';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ThemeToggle } from '../ui/ThemeToggle';
import type { AuthEntryMode } from '../modals/AuthEntryModal';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onStartTrial: () => void;
  onBookDemo: () => void;
  onOpenAuth: (mode: AuthEntryMode) => void;
}

const HOVER_SUPPRESSION_KEY = 'tm_nav_hover_suppressed_after_navigation';
const ROLE_SOLUTION_ROUTES: Record<RolePortalId, string> = {
  admin: '/solutions/organization-admin',
  'it-admin': '/solutions/it-admin',
  hr: '/solutions/hr-teams',
  manager: '/solutions/managers',
  'team-lead': '/solutions/team-leads',
  employee: '/solutions/employees',
};

function readHoverSuppression() {
  try {
    return window.sessionStorage.getItem(HOVER_SUPPRESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function Navbar({ theme, onToggleTheme, onStartTrial, onBookDemo, onOpenAuth }: NavbarProps) {
  const scrolled = useScrolled(16);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);
  const [hoverSuppressed, setHoverSuppressed] = useState(readHoverSuppression);
  const [megaMenuTop, setMegaMenuTop] = useState(72);
  const navRef = useRef<HTMLElement | null>(null);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const scrollUnlockRef = useRef<(() => void) | null>(null);
  const internalNavigationPendingRef = useRef(false);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const activeMenuRef = useRef<string | null>(null);
  const mobileOpenRef = useRef(false);
  activeMenuRef.current = openDropdown;
  mobileOpenRef.current = mobileOpen;
  const isMegaMenuOpen = openDropdown !== null;

  const isDropdownTriggerTarget = (target: EventTarget | null) => {
    if (!(target instanceof Node)) return false;
    return [...triggerRefs.current.values()].some((trigger) => trigger.parentElement?.contains(target));
  };

  useEffect(() => {
    const onDocPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      const insideDesktopTrigger = isDropdownTriggerTarget(target);
      const insideDesktopPanel = menuPanelRef.current?.contains(target) ?? false;
      const insideMobileNavbar = !window.matchMedia('(min-width: 1024px)').matches && (navRef.current?.contains(target) ?? false);
      if (!insideDesktopTrigger && !insideDesktopPanel && !insideMobileNavbar) {
        setOpenDropdown(null);
        setMobileOpen(false);
        setMobileCategory(null);
        scrollUnlockRef.current?.();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const activeMenu = activeMenuRef.current;
        const shouldRestoreMobileFocus = mobileOpenRef.current;
        setOpenDropdown(null);
        setMobileOpen(false);
        setMobileCategory(null);
        scrollUnlockRef.current?.();
        if (activeMenu) triggerRefs.current.get(activeMenu)?.focus();
        else if (shouldRestoreMobileFocus) mobileToggleRef.current?.focus();
      }
    };
    const onHistoryNavigation = () => {
      setOpenDropdown(null);
      setMobileOpen(false);
      setMobileCategory(null);
      scrollUnlockRef.current?.();
    };
    document.addEventListener('pointerdown', onDocPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onHistoryNavigation);
    window.addEventListener('hashchange', onHistoryNavigation);
    return () => {
      document.removeEventListener('pointerdown', onDocPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', onHistoryNavigation);
      window.removeEventListener('hashchange', onHistoryNavigation);
      scrollUnlockRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (!isMegaMenuOpen) return;
    const updateMenuPosition = () => {
      setMegaMenuTop(navRef.current?.getBoundingClientRect().bottom ?? 72);
    };
    updateMenuPosition();
    window.addEventListener('resize', updateMenuPosition);
    return () => window.removeEventListener('resize', updateMenuPosition);
  }, [isMegaMenuOpen]);

  useEffect(() => {
    if (!hoverSuppressed) return;
    const releaseAfterPointerLeavesNav = (event: PointerEvent) => {
      const pointerTarget = document.elementFromPoint(event.clientX, event.clientY);
      if (pointerTarget && navRef.current && !navRef.current.contains(pointerTarget)) {
        try { window.sessionStorage.removeItem(HOVER_SUPPRESSION_KEY); } catch { /* Storage can be unavailable. */ }
        internalNavigationPendingRef.current = false;
        setHoverSuppressed(false);
      }
    };
    document.addEventListener('pointermove', releaseAfterPointerLeavesNav, true);
    return () => document.removeEventListener('pointermove', releaseAfterPointerLeavesNav, true);
  }, [hoverSuppressed]);

  useEffect(() => {
    if (!isMegaMenuOpen) return;

    const desktopViewport = window.matchMedia('(min-width: 1024px)');
    if (!desktopViewport.matches) return;

    const scrollY = window.scrollY;
    const currentHash = window.location.hash;
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;
    const previousBodyPosition = body.style.position;
    const previousBodyTop = body.style.top;
    const previousBodyLeft = body.style.left;
    const previousBodyRight = body.style.right;
    const previousBodyWidth = body.style.width;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = 'hidden';
    // Root overflow alone can still allow viewport scrolling in Edge when the
    // pointer is over a portaled dropdown. Pin the page at its current offset;
    // the dropdown lives in its own fixed, scrollable panel above this layer.
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = 'auto';
    if (scrollbarWidth > 0) {
      const currentPaddingRight = Number.parseFloat(getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`;
    }

    let locked = true;
    const restoreScroll = () => {
      if (!locked) return;
      locked = false;
      html.style.overflow = previousHtmlOverflow;
      body.style.paddingRight = previousBodyPaddingRight;
      body.style.position = previousBodyPosition;
      body.style.top = previousBodyTop;
      body.style.left = previousBodyLeft;
      body.style.right = previousBodyRight;
      body.style.width = previousBodyWidth;
      if (window.location.hash === currentHash) window.scrollTo(0, scrollY);
      if (scrollUnlockRef.current === restoreScroll) scrollUnlockRef.current = null;
    };
    scrollUnlockRef.current = restoreScroll;

    const closeWhenMobile = (event: MediaQueryListEvent) => {
      if (!event.matches) setOpenDropdown(null);
    };
    desktopViewport.addEventListener('change', closeWhenMobile);

    return () => {
      desktopViewport.removeEventListener('change', closeWhenMobile);
      restoreScroll();
    };
  }, [isMegaMenuOpen]);

  const logoSrc = theme === 'dark' ? '/technomold-logo-dark.png' : '/technomold-logo-light.png';
  const closeMenus = () => {
    scrollUnlockRef.current?.();
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileCategory(null);
  };
  const clearHoverSuppression = () => {
    if (!hoverSuppressed) return;
    internalNavigationPendingRef.current = false;
    try { window.sessionStorage.removeItem(HOVER_SUPPRESSION_KEY); } catch { /* Storage can be unavailable. */ }
    setHoverSuppressed(false);
  };
  const handleInternalNavigation = (href: string, event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!href.startsWith('/') && !href.startsWith('#')) return;
    internalNavigationPendingRef.current = true;
    try { window.sessionStorage.setItem(HOVER_SUPPRESSION_KEY, '1'); } catch { /* Storage can be unavailable. */ }
    setHoverSuppressed(true);
    closeMenus();
    const targetUrl = new URL(href, window.location.href);
    if (targetUrl.origin !== window.location.origin || targetUrl.hash) return;

    event.preventDefault();
    if (targetUrl.pathname !== window.location.pathname) {
      window.history.pushState({}, '', `${targetUrl.pathname}${targetUrl.search}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo(0, 0);
    }
  };
  const resolveHref = (href?: string) =>
    href?.startsWith('#') && window.location.pathname !== '/' ? `/${href}` : (href ?? '/');

  const getGroups = (label: string, groups: NavDropdownGroup[]): NavDropdownGroup[] =>
    label === 'Solutions'
      ? [
          {
            label: 'By Role',
            items: ROLE_PORTALS.map((role) => ({
              label: role.name,
              description: role.tagline,
              href: ROLE_SOLUTION_ROUTES[role.id],
              icon: role.icon,
            })),
          },
          ...groups.filter((group) => group.label !== 'By Role'),
        ]
      : groups;

  const renderItem = (item: NavDropdownItem, mobile = false) => {
    const Icon = item.icon;
    const href = resolveHref(item.href);
    const isCurrentPage = href.split('#')[0] === window.location.pathname;
    return (
      <a
        key={item.label}
        href={href}
        onClick={(event) => handleInternalNavigation(href, event)}
        aria-current={isCurrentPage ? 'page' : undefined}
        className={`group flex items-start gap-2.5 rounded-xl p-2.5 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:hover:bg-slate-800/80 ${isCurrentPage ? 'bg-brand-50/70 dark:bg-brand-950/40' : ''} ${mobile ? 'w-full' : ''}`}
      >
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
          <Icon className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-slate-900 dark:text-white">{item.label}</span>
          <span className="mt-0.5 block text-xs leading-snug text-slate-500 dark:text-slate-400">{item.description}</span>
        </span>
      </a>
    );
  };

  return (
    <>
    <header
      ref={navRef}
      onMouseLeave={clearHoverSuppression}
      onPointerLeave={(event) => {
        if (event.pointerType === 'touch' || !activeMenuRef.current) return;
        const nextTarget = event.relatedTarget;
        // The portaled panel is outside the header in the DOM. Treat the header and
        // panel as one pointer region so crossing the small physical gap between
        // the trigger and dropdown does not close and remount the menu.
        if (!(nextTarget instanceof Node) || !menuPanelRef.current?.contains(nextTarget)) {
          setOpenDropdown(null);
        }
      }}
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90'
          : 'border-b border-transparent bg-white/75 backdrop-blur-sm dark:bg-slate-950/75'
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <a href="/" onPointerEnter={() => setOpenDropdown(null)} onClick={(event) => handleInternalNavigation('/', event)} className="flex shrink-0 items-center gap-2.5 focus-visible:rounded-lg" aria-label="Technomold HRMS Home">
            <img src={logoSrc} alt="Technomold IT Solutions" className="h-8 w-auto sm:h-9" />
            <span className="hidden rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-bold tracking-wider text-brand-700 ring-1 ring-inset ring-brand-200 sm:inline-block dark:bg-brand-950/60 dark:text-brand-300 dark:ring-brand-800">HRMS</span>
          </a>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item) => {
              if (!item.dropdown) {
                const href = resolveHref(item.href);
                return <a key={item.label} href={href} onPointerEnter={() => setOpenDropdown(null)} onClick={(event) => handleInternalNavigation(href, event)} className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white">{item.label}</a>;
              }

              const isOpen = openDropdown === item.label;
              const isCurrentCategory = item.label === 'Features'
                ? window.location.pathname.startsWith('/features/')
                : item.label === 'Solutions'
                  ? window.location.pathname.startsWith('/solutions/')
                  : item.label === 'Resources' && window.location.pathname.startsWith('/resources/');
              return (
                <div
                  key={item.label}
                  className="relative"
                  onPointerEnter={(event) => {
                    if ((event.pointerType === 'mouse' || event.pointerType === 'pen') && !hoverSuppressed) setOpenDropdown(item.label);
                  }}
                >
                  <button
                    ref={(element) => { if (element) triggerRefs.current.set(item.label, element); else triggerRefs.current.delete(item.label); }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mega-menu-${item.label.toLowerCase()}`}
                    onClick={() => { clearHoverSuppression(); setOpenDropdown(item.label); }}
                    onKeyDown={(event) => {
                      if (event.key !== 'ArrowDown') return;
                      event.preventDefault();
                      clearHoverSuppression();
                      setOpenDropdown(item.label);
                      requestAnimationFrame(() => menuPanelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus());
                    }}
                    aria-current={isCurrentCategory ? 'page' : undefined}
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${isOpen || isCurrentCategory ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}`}
                  >
                    {item.label}<ChevronDown className={`h-4 w-4 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex" onPointerEnter={() => setOpenDropdown(null)}>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button type="button" onClick={() => onOpenAuth('sign-in')} className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">Sign In</button>
            <button type="button" onClick={() => onOpenAuth('sign-up')} className="rounded-lg px-2 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-brand-950/50">Sign Up</button>
            <Button variant="outline" size="sm" onClick={onBookDemo}>Book a Demo</Button>
            <Button size="sm" onClick={onStartTrial}>Start Free Trial</Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button ref={mobileToggleRef} type="button" onClick={() => setMobileOpen((prev) => !prev)} aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen ? (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-elevated lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="space-y-1">
            {NAV_LINKS.map((item) => item.dropdown ? (
              <div key={item.label} className="border-b border-slate-100 py-1 dark:border-slate-800">
                <button type="button" aria-expanded={mobileCategory === item.label} onClick={() => setMobileCategory((prev) => prev === item.label ? null : item.label)} className="flex w-full items-center justify-between rounded-lg px-2 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800">
                  {item.label}<ChevronDown className={`h-4 w-4 transition-transform ${mobileCategory === item.label ? 'rotate-180' : ''}`} />
                </button>
                {mobileCategory === item.label ? <div className="grid grid-cols-1 gap-1 pb-2 sm:grid-cols-2">{getGroups(item.label, item.dropdown).flatMap((group) => group.items).map((sub) => renderItem(sub, true))}</div> : null}
              </div>
            ) : <a key={item.label} href={resolveHref(item.href)} onClick={(event) => handleInternalNavigation(resolveHref(item.href), event)} className="block rounded-lg px-2 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800">{item.label}</a>)}
          </div>
          <div className="grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <Button fullWidth onClick={() => { closeMenus(); onStartTrial(); }}>Start Free Trial</Button>
            <Button variant="outline" fullWidth onClick={() => { closeMenus(); onBookDemo(); }}>Book a Demo</Button>
            <button type="button" onClick={() => { closeMenus(); onOpenAuth('sign-in'); }} className="py-2 text-center text-sm font-semibold text-slate-600 hover:text-brand-700 dark:text-slate-300">Sign In</button>
            <button type="button" onClick={() => { closeMenus(); onOpenAuth('sign-up'); }} className="py-2 text-center text-sm font-semibold text-brand-700 hover:text-brand-800 dark:text-brand-300">Sign Up</button>
          </div>
        </div>
      ) : null}
    </header>
    {isMegaMenuOpen && typeof document !== 'undefined' ? createPortal((() => {
      const activeItem = NAV_LINKS.find((item) => item.label === openDropdown && item.dropdown);
      if (!activeItem?.dropdown) return null;
      const groups = getGroups(activeItem.label, activeItem.dropdown);
      const productMenu = activeItem.label === 'Features';
      return (
        <div
          ref={menuPanelRef}
          className="fixed left-1/2 z-[60] hidden w-[calc(100vw-2rem)] max-w-[1120px] -translate-x-1/2 lg:block"
          style={{ top: `${megaMenuTop}px` }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'touch') return;
            // The header is the other half of the interaction region. Keep the
            // menu mounted while the pointer crosses back over it to a trigger.
            if (!(event.relatedTarget instanceof Node) || !navRef.current?.contains(event.relatedTarget)) {
              setOpenDropdown(null);
            }
          }}
        >
          <div id={`mega-menu-${activeItem.label.toLowerCase()}`} className="mega-menu-scroll-panel rounded-2xl border border-slate-200 bg-white p-5 shadow-elevated dark:border-slate-700 dark:bg-slate-900 sm:p-6">
            <div className={`grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-5 gap-y-6 ${productMenu ? 'xl:grid-cols-[repeat(5,minmax(0,1fr))]' : 'sm:grid-cols-[repeat(2,minmax(0,1fr))]'}`}>
              {groups.map((group) => (
                <div key={group.label}>
                  <h3 className="mb-2 px-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">{group.label}</h3>
                  <div className="space-y-0.5">{group.items.map((sub) => renderItem(sub))}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400">Explore the tools and workflows in Technomold HRMS.</span>
              <button type="button" onClick={() => { closeMenus(); onBookDemo(); }} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-300 dark:hover:bg-brand-950/60">
                Book a product demo<ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      );
    })(), document.body) : null}
    </>
  );
}
