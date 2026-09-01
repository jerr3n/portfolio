import * as react from "react"
import {
  IconBrandGit,
  IconBrandGithub,
  IconBrandGolang,
  IconBrandJavascript,
  IconBrandReact,
  IconBrandTypescript,
  IconExternalLink,
  IconProps,
} from "@tabler/icons-react"
import IconLuau from "@/components/icons/icon-luau"
import IconSqlite from "@/components/icons/icon-sqlite"

type Icon = react.ForwardRefExoticComponent<
  IconProps & react.RefAttributes<SVGSVGElement>
>

const languages = {
  ts: { name: "TypeScript", icon: IconBrandTypescript },
  go: { name: "Go", icon: IconBrandGolang },
  luau: { name: "Luau", icon: IconLuau },
  react: { name: "React", icon: IconBrandReact },
  sqlite: { name: "SQLite", icon: IconSqlite },
  js: { name: "JavaScript", icon: IconBrandJavascript },
} as const satisfies Record<string, LangMeta>

type LangMeta = {
  name: string
  icon: Icon
}

const aticons = {
  git: IconBrandGit,
  github: IconBrandGithub,
  ext: IconExternalLink,
} as const satisfies Record<string, Icon>

type AtIconMeta = {
  name: string
  icon: Icon
}


export type Language = keyof typeof languages
export type AtIcon = keyof typeof aticons

type WorkAt = {
  icon: AtIcon,
  name: string,
  url: string,
}

type PreviewWork = {
  name: string
  description: string
  image?: string
  langs: Language[],
  at: WorkAt[]
}
