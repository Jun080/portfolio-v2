import arrowIconRight from "../../assets/arrow-right.svg";
import arrowIconLeft from "../../assets/arrow-left.svg";

type ColorVariant = "text" | "blue-800" | "neutral-900" | "neutral-100" | "blue-300";
type ArrowDirection = "none" | "left" | "right";
type ElementType = "button" | "p";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    color?: ColorVariant;
    arrow?: ArrowDirection;
    typo?: string;
    className?: string;
    as?: ElementType;
}

export default function Button({
    children,
    color = "text",
    arrow = "none",
    typo = "button-text",
    className = "",
    as = "button",
    ...props
}: ButtonProps) {
    const colorVariants: Record<ColorVariant, { bg: string; text: string; arrowFill: string }> = {
        text: {
            bg: "bg-transparent",
            text: "text-neutral-900",
            arrowFill: "",
        },
        "blue-800": {
            bg: "bg-blue-800",
            text: "text-neutral-50",
            arrowFill: "stroke-blue-200",
        },
        "neutral-900": {
            bg: "bg-neutral-900",
            text: "text-neutral-50",
            arrowFill: "stroke-blue-200",
        },
        "neutral-100": {
            bg: "bg-neutral-100",
            text: "text-neutral-900",
            arrowFill: "stroke-neutral-500",
        },
        "blue-300": {
            bg: "bg-blue-300",
            text: "text-neutral-900",
            arrowFill: "stroke-neutral-500",
        },
    };

    const variant = colorVariants[color];
    const isLeftArrow = arrow === "left";
    const isRightArrow = arrow === "right";
    const padding = color === "text" ? "" : "p-md";

    const classNameValue = `
                inline-flex items-center gap-md rounded-md border-none w-fit
                ${padding}
                ${typo}
                ${variant.bg}
                ${variant.text}
                ${className}
      `;

    const content = (
        <>
            {isLeftArrow && (
                <img
                    alt=""
                    className={`h-5 w-5 ${variant.arrowFill}`}
                    src={arrowIconLeft}
                />
            )}
            {children}
            {isRightArrow && (
                <img
                    alt=""
                    className={`h-5 w-5 ${variant.arrowFill}`}
                    src={arrowIconRight}
                />
            )}
        </>
    );

    if (as === "p") {
        return (
            <p className={classNameValue}>
                {content}
            </p>
        );
    }

    return (
        <button
            className={`${classNameValue} cursor-pointer`}
            {...props}
        >
            {content}
        </button>
    );
}