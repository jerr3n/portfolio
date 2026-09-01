import { Separator } from "@/components/ui/separator"
import { RotatingText } from "@/components/rotating-text"
import { WorksPreview } from "@/components/works-preview"
import { IconAbacus } from "@tabler/icons-react"
import IconLuau from "@/components/icons/icon-sqlite"
import IconSqlite from "@/components/icons/icon-luau"

export default function Page() {
  return (
    <div className={"flex h-screen w-full"}>
      <div
        className={"flex h-full w-3/7 items-center justify-center bg-accent"}
      >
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
      </div>
      <div className={"flex h-full w-4/7 items-center justify-center"}>
        <WorksPreview />
        <IconSqlite/>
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
