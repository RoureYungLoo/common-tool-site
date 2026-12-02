import { ArrowUpRight, Star } from "lucide-react"
import type { PointerEvent } from "react"
import { Link } from "react-router-dom"
import { toggleFavorite } from "../lib/storage"
import { preloadTool } from "../tools"
import type { ToolDefinition } from "../types"

function alignCardHover({ currentTarget: card, pointerType }: PointerEvent<HTMLElement>) {
  if (pointerType === "touch" || !card.parentElement) return
  const cardBounds = card.getBoundingClientRect()
  const gridBounds = card.parentElement.getBoundingClientRect()
  const atLeft = Math.abs(cardBounds.left - gridBounds.left) < 1
  const atRight = Math.abs(cardBounds.right - gridBounds.right) < 1
  const origin = atLeft === atRight ? "center" : atLeft ? "left" : "right"
  card.style.setProperty("--card-hover-origin", origin)
}

export default function ToolCard({ tool, favorite, dense = false }: { tool: ToolDefinition; favorite: boolean; dense?: boolean }) {
  const Icon = tool.icon
  return <article className="tool-card relative grid min-w-0" onPointerEnter={alignCardHover}>
    <div className="tool-card-surface relative min-w-0">
      <Link to={`/tools/${tool.id}`} className={`flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-brand-deep ${dense ? "min-h-[58px] items-center gap-1.5 py-2 pr-12 pl-2" : "min-h-[94px] items-start gap-3 px-4 py-[15px] pr-[42px]"}`} aria-label={`打开${tool.name}`} onMouseEnter={() => preloadTool(tool.id)} onFocus={() => preloadTool(tool.id)}>
        <span className={`tool-icon grid flex-none place-items-center ${dense ? "h-[30px] w-[30px]" : "h-9 w-9"}`}><Icon size={dense ? 17 : 21} strokeWidth={1.8} /></span>
        <span className="flex min-w-0 flex-1 flex-col">
          <strong className={`tool-card-title ${dense ? "truncate text-xs" : "text-[15px]"}`}>{tool.shortName}</strong>
          {!dense && <small className="tool-card-description mt-2 line-clamp-2 text-xs leading-6">{tool.description}</small>}
        </span>
        {!dense && <ArrowUpRight className="tool-card-arrow pointer-events-none absolute right-[17px] bottom-[17px]" size={17} />}
      </Link>
      <button type="button" className={`absolute grid h-11 w-11 place-items-center border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-app-brand-deep ${dense ? "top-1/2 right-1 -translate-y-1/2" : "top-0.5 right-1.5"} ${favorite ? "text-app-brand-deep" : "text-app-muted hover:text-app-brand-deep"}`} aria-label={favorite ? "取消收藏" : "收藏"} aria-pressed={favorite} onClick={() => toggleFavorite(tool.id)}><Star size={15} fill={favorite ? "currentColor" : "none"} /></button>
    </div>
  </article>
}
