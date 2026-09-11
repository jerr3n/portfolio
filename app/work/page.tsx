import { Separator } from "@/components/ui/separator"
import { RotatingText } from "@/components/rotating-text"
import { FeaturedProjects } from "@/components/featured-projects"
import { IconAbacus, IconBrandGithub } from "@tabler/icons-react"
import IconLuau from "@/components/icons/icon-sqlite"
import IconSqlite from "@/components/icons/icon-luau"
import Link from "next/link"

export default function Page() {
  return (
    <div className={"flex h-screen w-full"}>
      <div
        className={"flex h-full w-3/7 items-center justify-center bg-accent"}
      >
        <div className={"flex flex-col gap-4"}>
          <div>
            <div className={"text-6xl"}>I'm Jerren,</div>
            <div className={"text-6xl"}>
              I'm{" "}
              <RotatingText
                article
                words={["Developer", "Engineer", "Sysadmin"]}
              />
            </div>
          </div>
          <Link href={"https://github.com/jerr3n"}>
            <div
              className={
                "flex gap-1 transition-colors hover:text-muted-foreground"
              }
            >
              <IconBrandGithub /> jerr3n
            </div>
          </Link>
        </div>
      </div>
      <div className={"flex h-full w-4/7 items-center justify-center"}>
        <FeaturedProjects />
      </div>
      <div className={"text-md fixed top-4 right-4 flex gap-2"}>
        <div>Blog</div>
        <Separator orientation={"vertical"} />
        <div>Work</div>
        <Separator orientation={"vertical"} />
        <div>Contact</div>
      </div>
    </div>
  )
}
