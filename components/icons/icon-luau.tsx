import * as react from "react"
import { forwardRef } from "react"
import { IconProps } from "@tabler/icons-react"

const IconLuau: react.ForwardRefExoticComponent<
  IconProps & react.RefAttributes<SVGSVGElement>
> = forwardRef(
  (
    {
      color = "currentColor",
      size = 24,
      stroke = 2,
      title,
      className,
      children,
      ...rest
    },
    ref,
  ) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={["tabler-icon", "tabler-icon-brand-luau", className].join(" ")}
      {...rest}
    >
      {title && <title>{title}</title>}
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      {/* tile, tilted 15deg like the logo */}
      <path d="M7.726 3.608 L19.897 6.869 A0.7 0.7 0 0 1 20.392 7.726 L17.131 19.897 A0.7 0.7 0 0 1 16.274 20.392 L4.103 17.131 A0.7 0.7 0 0 1 3.608 16.274 L6.869 4.103 A0.7 0.7 0 0 1 7.726 3.608 Z" />
      {/* the small square in the tile's upper right */}
      <path d="M14.298 8.061 L17.099 8.811 A0.3 0.3 0 0 1 17.311 9.179 L16.561 11.98 A0.3 0.3 0 0 1 16.193 12.192 L13.392 11.441 A0.3 0.3 0 0 1 13.18 11.074 L13.93 8.273 A0.3 0.3 0 0 1 14.298 8.061 Z" />
      {children}
    </svg>
  ),
)

IconLuau.displayName = "IconLuau"

export default IconLuau
export { IconLuau }
