import { z } from "zod"

const LANGUAGES = ["ts", "go", "luau", "react", "sqlite", "js"] as const
export type Language = (typeof LANGUAGES)[number]

const ATICON = ["github", "git", "ext"] as const
export type AtIcon = (typeof ATICON)[number]

const PreviewWork = z.object({
  name: z.string(),
  description: z.string(),
  image: z.string().optional(),
  langs: z.array(z.enum(LANGUAGES)),
  at: z.array(
    z.object({
      icon: z.enum(ATICON),
      name: z.string(),
      url: z.string()
    })
  )
})


// const raw = parse(
//   readFileSync(join(process.cwd(), "data", "featured-projects.yaml"), "utf8")
// )
//
// export const featuredProjects = z.array(PreviewWork).parse(raw)
