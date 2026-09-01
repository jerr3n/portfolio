import * as react from "react"
import { forwardRef } from "react"
import { IconProps } from "@tabler/icons-react"

const IconSqlite: react.ForwardRefExoticComponent<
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
      className={["tabler-icon", "tabler-icon-brand-sqlite", className].join(
        " ",
      )}
      {...rest}
    >
      {title && <title>{title}</title>}
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      {/* the rounded square; the quill's shaft stands in for its right edge */}
      <path d="M11 4h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7" />
      {/* the vane: tabler's own feather geometry - half-width 3.535, barbs
          5.657 apart, arc cap - rebuilt at 0.85 scale, 16deg off vertical */}
      <path d="M20.46 6.32A3 3 0 0 0 14.68 4.66" />
      <path d="M14.68 4.66L12.03 13.9" />
      <path d="M20.46 6.32L17.81 15.56" />
      {/* the shaft */}
      <path d="M13.43 19.93L16.74 8.38" />
      {/* the barbs */}
      <path d="M14.68 4.66L16.74 8.38L20.46 6.32" />
      <path d="M13.36 9.28L15.42 13L19.13 10.94" />
      <path d="M12.03 13.9L14.09 17.62L17.81 15.56" />
      {children}
    </svg>
  ),
)

IconSqlite.displayName = "IconSqlite"

export default IconSqlite
export { IconSqlite }
