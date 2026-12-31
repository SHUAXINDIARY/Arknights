import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { getT } from "../utils/I18n/i18n";

type Color = "default" | "primary" | "secondary" | "success" | "warning" | "danger";
type Variant = "solid" | "flat" | "light" | "bordered";

const colorClasses: Record<Color, string> = {
  default: "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600",
  primary: "bg-blue-600 text-white hover:bg-blue-500",
  secondary: "bg-violet-600 text-white hover:bg-violet-500",
  success: "bg-emerald-600 text-white hover:bg-emerald-500",
  warning: "bg-amber-500 text-white hover:bg-amber-400",
  danger: "bg-rose-600 text-white hover:bg-rose-500",
};

const flatClasses: Record<Color, string> = {
  default: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
  primary: "bg-blue-500/15 text-blue-600 hover:bg-blue-500/25 dark:text-blue-300",
  secondary: "bg-violet-500/15 text-violet-600 hover:bg-violet-500/25 dark:text-violet-300",
  success: "bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 dark:text-emerald-300",
  warning: "bg-amber-500/15 text-amber-700 hover:bg-amber-500/25 dark:text-amber-300",
  danger: "bg-rose-500/15 text-rose-600 hover:bg-rose-500/25 dark:text-rose-300",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  onPress?: () => void;
  color?: Color;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  isDisabled?: boolean;
  isLoading?: boolean;
}

export function Button({
  children,
  className = "",
  color = "primary",
  variant = "solid",
  size = "md",
  isDisabled,
  isLoading,
  onPress,
  onClick,
  type = "button",
  ...props
}: ButtonProps) {
  // Variants share the same metrics so loading never shifts surrounding actions.
  return (
    <button
      {...props}
      type={type}
      disabled={props.disabled || isDisabled || isLoading}
      aria-busy={isLoading || undefined}
      onClick={(event) => { onClick?.(event); onPress?.(); }}
      className={"archive-button " + className}
      data-variant={variant}
      data-color={color}
      data-size={size}
    >
      {isLoading ? <span aria-hidden="true" className="archive-spinner" /> : null}
      {children}
    </button>
  );
}

export function Card({ className = "", children, shadow, ...props }: HTMLAttributes<HTMLDivElement> & { shadow?: string }) {
  return <div {...props} className={`rounded-2xl bg-white ${shadow === "none" ? "shadow-none" : "shadow-md"} dark:bg-slate-900 ${className}`}>{children}</div>;
}

export function CardHeader({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={className}>{children}</div>;
}

export function CardBody({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={className}>{children}</div>;
}

export function CardFooter({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={className}>{children}</div>;
}

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  color?: Color;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  classNames?: { base?: string; content?: string };
}

export function Chip({ className = "", color = "default", variant = "solid", size = "md", classNames, children, ...props }: ChipProps) {
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : size === "lg" ? "px-4 py-2" : "px-3 py-1";
  const colorClass = variant === "flat" ? flatClasses[color] : colorClasses[color];
  return <span {...props} className={`inline-flex items-center rounded-full font-medium ${sizeClass} ${colorClass} ${classNames?.base || ""} ${className}`}>{children}</span>;
}

export function Progress({ value = 0, label, showValueLabel = false, className = "", size, color = "primary", classNames, ...props }: HTMLAttributes<HTMLDivElement> & { value?: number; label?: string; showValueLabel?: boolean; size?: string; color?: Color; classNames?: { label?: string; value?: string } }) {
  const percentage = Math.max(0, Math.min(100, value));
  const barColor = color === "success" ? "bg-emerald-500" : color === "warning" ? "bg-amber-500" : color === "secondary" ? "bg-violet-500" : "bg-blue-500";
  const barHeight = size === "sm" ? "h-1.5" : "h-2";
  return (
    <div {...props} className={`w-full ${className}`}>
      {(label || showValueLabel) && <div className={`mb-1 flex justify-between text-xs text-slate-500 ${classNames?.label || ""}`}><span>{label}</span>{showValueLabel ? <span className={classNames?.value}>{Math.round(percentage)}%</span> : null}</div>}
      <div className={`${barHeight} overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700`}><div className={`h-full rounded-full ${barColor} transition-[width] duration-300`} style={{ width: `${percentage}%` }} /></div>
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  label?: string;
}

/** Use the caller's value when supplied. Uncontrolled inputs keep only their own draft. */
export function Input({ className = "", label, onValueChange, onClear, onChange, value, defaultValue, ...props }: InputProps): React.JSX.Element {
  const [draft, setDraft] = useState(String(defaultValue ?? ""));
  const displayedValue = value ?? draft;
  return (
    <label className={"archive-input " + className}>
      {label ? <span className="archive-field-label">{label}</span> : null}
      <span className="archive-input__wrap" data-clearable={Boolean(onClear && displayedValue)}>
        <input {...props} value={displayedValue} onChange={(event) => {
          if (value === undefined) setDraft(event.target.value);
          onChange?.(event);
          onValueChange?.(event.target.value);
        }} className="archive-control" />
        {onClear && displayedValue ? <button type="button" aria-label={getT("archiveClearSearch")} className="archive-input__clear" onClick={() => {
          if (value === undefined) setDraft("");
          onClear();
          onValueChange?.("");
        }}>×</button> : null}
      </span>
    </label>
  );
}

export interface SelectProps extends HTMLAttributes<HTMLSelectElement> {
  defaultSelectedKeys?: string[];
  label?: string;
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void;
  startContent?: ReactNode;
  size?: string;
  variant?: string;
  classNames?: { trigger?: string };
}

export function Select({ className = "", label, startContent, defaultSelectedKeys, children, size, variant, classNames, ...props }: SelectProps) {
  const selectSize = size === "sm" ? "py-1 text-sm" : "py-2";
  const selectVariant = variant === "flat" ? "border-transparent" : "";
  return (
    <label className={`block ${className}`}>
      {label ? <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">{label}</span> : null}
      <span className={`archive-control archive-native-select ${selectVariant} ${classNames?.trigger || ""}`}>
        {startContent}
        <select {...props} defaultValue={defaultSelectedKeys?.[0]} className={`w-full bg-transparent text-current ${selectSize}`}>{children}</select>
      </span>
    </label>
  );
}

export function SelectItem({ children, value, startContent }: { children: ReactNode; value: string; startContent?: ReactNode }) {
  void startContent;
  return <option value={value}>{children}</option>;
}

export function Avatar({ src, className = "", alt = "avatar" }: { src?: string; className?: string; alt?: string }) {
  return <img src={src} alt={alt} className={`h-10 w-10 rounded-full object-cover ${className}`} />;
}

export function Image({ src, className = "", alt = "" }: { src?: string; className?: string; alt?: string }) {
  return <img src={src} alt={alt} className={`max-w-full object-cover ${className}`} />;
}

export function Link({ href, children, className = "", target, ...props }: HTMLAttributes<HTMLAnchorElement> & { href: string; target?: string }) {
  return <a {...props} href={href} target={target} rel={target === "_blank" ? "noreferrer" : undefined} className={className}>{children}</a>;
}

export function useDisclosure(initial = false) {
  const [isOpen, setIsOpen] = useState(initial);
  return { isOpen, onOpen: () => setIsOpen(true), onClose: () => setIsOpen(false), onOpenChange: (open: boolean) => setIsOpen(open) };
}

/** Trap focus while a picker is open and return it to its original trigger on close. */
function useDialogFocus(isOpen: boolean, backdrop: React.RefObject<HTMLDivElement>, onOpenChange?: (open: boolean) => void): void {
  const closeRef = useRef(onOpenChange);
  useEffect(() => { closeRef.current = onOpenChange; }, [onOpenChange]);
  useEffect(() => {
    if (!isOpen || !backdrop.current) return;
    const previous = document.activeElement;
    const panel = backdrop.current.querySelector<HTMLElement>("[role=dialog]");
    if (!panel) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = (): HTMLElement[] => Array.from(panel.querySelectorAll<HTMLElement>(
      "button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex='0']",
    )).filter((element) => element.getClientRects().length > 0);
    (panel.querySelector<HTMLElement>("input, select") ?? panel).focus();
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") { event.preventDefault(); closeRef.current?.(false); }
      if (event.key !== "Tab") return;
      const controls = focusable();
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first || !last) { event.preventDefault(); return; }
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [backdrop, isOpen]);
}

interface ModalContextValue { close: () => void; }
const ModalContext = createContext<ModalContextValue | null>(null);

export function Modal({ isOpen, onOpenChange, animateClose = false, children }: { isOpen: boolean; onOpenChange?: (open: boolean) => void; animateClose?: boolean; size?: string; classNames?: Record<string, string>; children: ReactNode }) {
  const [isPresent, setIsPresent] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setIsPresent(true);
      return;
    }
    if (!animateClose || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPresent(false);
      return;
    }
    if (!isPresent) return;
    // Fallback if animationend is skipped; cancel on reopen or unmount.
    const timeout = window.setTimeout(() => setIsPresent(false), 260);
    return () => window.clearTimeout(timeout);
  }, [isOpen, isPresent, animateClose]);

  const backdrop = useRef<HTMLDivElement>(null);
  useEffect(() => { if (backdrop.current) backdrop.current.inert = !isOpen; }, [isOpen, isPresent]);
  useDialogFocus(isOpen, backdrop, onOpenChange);
  if (!isOpen && (!animateClose || !isPresent)) return null;
  const close = () => { if (isOpen) onOpenChange?.(false); };
  return createPortal(
    <div
      ref={backdrop}
      data-state={isOpen ? "open" : "closed"}
      aria-hidden={!isOpen || undefined}
      className="ui-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}
      onAnimationEnd={(event) => {
        if (!isOpen && event.target === event.currentTarget) setIsPresent(false);
      }}
    >
      <ModalContext.Provider value={{ close }}>{children}</ModalContext.Provider>
    </div>,
    document.body,
  );
}

/** Dialog titles belong to their callers so that pickers and image previews announce their context. */
export function ModalContent({ className = "", children, ...props }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & { children: ReactNode | ((onClose: () => void) => ReactNode) }): React.JSX.Element {
  const context = useContext(ModalContext);
  const content = typeof children === "function" ? children(context?.close ?? (() => undefined)) : children;
  return <div {...props} tabIndex={-1} role="dialog" aria-modal="true" className={"ui-modal-panel " + className}>{content}</div>;
}

export function ModalHeader({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`shrink-0 border-b border-slate-200 px-5 py-4 dark:border-slate-700 ${className}`}>{children}</div>; }
export function ModalBody({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 ${className}`}>{children}</div>; }
export function ModalFooter({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`flex shrink-0 justify-end gap-2 border-t border-slate-200 px-5 py-4 dark:border-slate-700 ${className}`}>{children}</div>; }

interface DrawerContextValue { close: () => void; }
const DrawerContext = createContext<DrawerContextValue | null>(null);

/** Portaling the drawer avoids clipping by route transitions and the sticky header. */
export function Drawer({ isOpen, onOpenChange, children }: { isOpen: boolean; onOpenChange?: (open: boolean) => void; placement?: "left" | "right"; size?: string; classNames?: Record<string, string>; children: ReactNode }): React.JSX.Element | null {
  const backdrop = useRef<HTMLDivElement>(null);
  useDialogFocus(isOpen, backdrop, onOpenChange);
  if (!isOpen) return null;
  const close = (): void => onOpenChange?.(false);
  return createPortal(<div ref={backdrop} className="ui-drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}><DrawerContext.Provider value={{ close }}>{children}</DrawerContext.Provider></div>, document.body);
}

export function DrawerContent({ children }: { children: ReactNode | ((onClose: () => void) => ReactNode) }): React.JSX.Element {
  const context = useContext(DrawerContext);
  const content = typeof children === "function" ? children(context?.close ?? (() => undefined)) : children;
  return <aside role="dialog" aria-modal="true" aria-label={getT("Language")} tabIndex={-1} className="ui-drawer-panel">{content}</aside>;
}
export function DrawerHeader({ className = "", children }: HTMLAttributes<HTMLDivElement>) { return <div className={`px-5 py-4 ${className}`}>{children}</div>; }
export function DrawerBody({ className = "", children }: HTMLAttributes<HTMLDivElement>) { return <div className={`px-5 py-4 ${className}`}>{children}</div>; }
export function DrawerFooter({ className = "", children }: HTMLAttributes<HTMLDivElement>) { return <div className={`px-5 py-4 ${className}`}>{children}</div>; }

interface PopoverContextValue { open: boolean; toggle: () => void; }
const PopoverContext = createContext<PopoverContextValue | null>(null);

export function Popover({ isOpen = false, onOpenChange, children }: { isOpen?: boolean; onOpenChange?: (open: boolean) => void; placement?: string; children: ReactNode }) {
  const toggle = () => onOpenChange?.(!isOpen);
  return <PopoverContext.Provider value={{ open: isOpen, toggle }}><div className="relative inline-block">{children}</div></PopoverContext.Provider>;
}

export function PopoverTrigger({ children }: { children: ReactElement }) {
  const context = useContext(PopoverContext);
  if (!context || !isValidElement(children)) return children;
  const childProps = children.props as { onClick?: (event: React.MouseEvent) => void; onPress?: () => void };
  if (childProps.onPress) return children;
  const originalClick = childProps.onClick;
  return cloneElement(children as ReactElement<{ onClick?: (event: React.MouseEvent) => void }>, { onClick: (event: React.MouseEvent) => { originalClick?.(event); context.toggle(); } });
}

export function PopoverContent({ children }: { children: ReactNode }) {
  const context = useContext(PopoverContext);
  if (!context?.open) return null;
  return <div className="ui-popover-panel absolute bottom-full left-1/2 z-30 mb-2 w-64 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">{children}</div>;
}
