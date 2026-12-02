import { ArrowRight, Search } from "lucide-react"
import { useOutletContext } from "react-router-dom"
import ToolCard from "../components/ToolCard"
import content from "../content.json"
import { useStoredTools } from "../hooks/useStoredTools"
import { usePageMeta } from "../hooks/usePageMeta"
import { tools } from "../tools"
import { TOOL_CATEGORIES } from "../types"

const defaultPopularToolIds = [
  "json-formatter",
  "timestamp",
  "base64",
  "url-codec",
  "uuid-generator",
  "regex-tester",
]

export default function HomePage() {
  const meta = content.pages.home
  usePageMeta(meta.title, meta.description, meta.path, meta.index)
  const { openSearch } = useOutletContext<{ openSearch: () => void }>()
  const { favorites, recents, usage } = useStoredTools()
  const usedToolIds = Object.entries(usage)
    .sort(([, left], [, right]) => right.count - left.count || right.lastUsed - left.lastUsed)
    .map(([id]) => id)
  const featuredIds = [...new Set([...usedToolIds, ...recents, ...defaultPopularToolIds])].slice(0, 6)
  const featured = featuredIds.map((id) => tools.find((tool) => tool.id === id)).filter((tool) => tool !== undefined)
  const gridClass = "grid grid-cols-6 gap-3 max-[1150px]:grid-cols-5 max-[950px]:grid-cols-4 max-[800px]:grid-cols-2 max-[540px]:grid-cols-1"
  return <>
    <h1 className="sr-only">{meta.title}</h1>
    <section className="hero px-4 py-9 max-[540px]:py-6" aria-label="工具搜索">
      <button type="button" className="hero-search mx-auto flex h-[52px] w-full max-w-[620px] cursor-text items-center gap-3 px-3 pl-[17px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-brand-deep max-[540px]:h-[50px]" onClick={openSearch} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K">
        <Search size={21} aria-hidden="true" /><span className="flex-1">搜索工具</span><kbd className="px-2 py-1 max-[540px]:hidden" aria-hidden="true">Ctrl K</kbd>
      </button>
    </section>

    <section className="mx-auto w-[calc(100%-2rem)] max-w-[1440px]">
      <div className="mt-1 mb-11 max-[540px]:mb-9">
        <div className="mb-[15px] flex items-end justify-between"><div><h2 className="m-0 text-[23px] tracking-[-.03em]">常用工具</h2></div><a className="flex items-center gap-1.5 text-[13px] text-app-muted hover:text-app-text" href="#all-tools">查看全部 <ArrowRight size={16} /></a></div>
        <div className={gridClass}>{featured.map((tool) => <ToolCard key={tool.id} tool={tool} favorite={favorites.includes(tool.id)} dense />)}</div>
      </div>
      <div className="mt-1 mb-11 max-[540px]:mb-9" id="all-tools">
        <div className="mb-[15px] flex items-end justify-between"><div><h2 className="m-0 text-[23px] tracking-[-.03em]">全部工具</h2></div></div>
        <div className="grid gap-8">
          {TOOL_CATEGORIES.map((category) => {
            const categoryTools = tools.filter((tool) => tool.category === category.id)
            return <section className="min-w-0" key={category.id}>
              <div className="mb-2 flex min-h-7 items-center gap-2"><h3 className="m-0 text-sm font-semibold">{category.label}</h3><span className="text-xs tabular-nums text-app-muted">{categoryTools.length}</span></div>
              <div className={gridClass}>{categoryTools.map((tool) => <ToolCard key={tool.id} tool={tool} favorite={favorites.includes(tool.id)} dense />)}</div>
            </section>
          })}
        </div>
      </div>
    </section>
  </>
}
