import { Link } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

type ColorVariant = "text" | "blue-800" | "neutral-900" | "neutral-100" | "neutral-50" | "blue-300" | "outline-light";
type ArrowDirection = "none" | "left" | "right";
type Size = "md" | "lg";

interface CommonProps {
    children: React.ReactNode;
    color?: ColorVariant;
    arrow?: ArrowDirection;
    size?: Size;
    typo?: string;
    className?: string;
}

type ButtonProps = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>;
type LinkButtonProps = CommonProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const colorVariants: Record<ColorVariant, string> = {
    text: "bg-transparent text-neutral-900",
    "blue-800": "bg-blue-800 text-neutral-50 hover:bg-blue-900",
    "neutral-900": "bg-neutral-900 text-neutral-50 hover:bg-neutral-700",
    "neutral-100": "bg-neutral-100 text-neutral-900 hover:bg-neutral-50",
    "neutral-50": "bg-neutral-50 text-neutral-900 hover:bg-blue-100",
    "blue-300": "bg-blue-300 text-neutral-900 hover:bg-blue-200",
    "outline-light": "bg-transparent text-neutral-50 border-2 border-solid border-neutral-50 hover:bg-neutral-50 hover:text-neutral-900",
};

const sizes: Record<Size, { padding: string; typo: string }> = {
    md: { padding: "p-md", typo: "button-text" },
    lg: { padding: "px-xl py-lg", typo: "p-highlight" },
};

function classes({ color = "text", size = "md", typo, className = "" }: Omit<CommonProps, "children">) {
    const padding = color === "text" ? "" : sizes[size].padding;
    return `inline-flex items-center gap-md rounded-md w-fit cursor-pointer transition-colors ${padding} ${typo ?? sizes[size].typo} ${colorVariants[color]} ${className}`;
}

const iconProps = { "aria-hidden": true, focusable: false, size: "1.2em", strokeWidth: 2, className: "shrink-0" } as const;

function Content({ children, arrow = "none", external = false }: Pick<CommonProps, "children" | "arrow"> & { external?: boolean }) {
    const RightIcon = external ? ArrowUpRight : ArrowRight;
    return (
        <>
            {arrow === "left" && <ArrowLeft {...iconProps} />}
            {children}
            {arrow === "right" && <RightIcon {...iconProps} />}
        </>
    );
}

export default function Button({ children, color, arrow, size, typo, className, type = "button", ...props }: ButtonProps) {
    return (
        <button type={type} className={`border-none ${classes({ color, size, typo, className })}`} {...props}>
            <Content arrow={arrow}>{children}</Content>
        </button>
    );
}

export function LinkButton({ children, color, arrow, size, typo, className, href, ...props }: LinkButtonProps) {
    const cls = classes({ color, size, typo, className });
    const content = <Content arrow={arrow} external={props.target === "_blank"}>{children}</Content>;
    if (href.startsWith("/")) {
        return <Link to={href} className={cls} {...props}>{content}</Link>;
    }
    return <a href={href} className={cls} {...props}>{content}</a>;
}
