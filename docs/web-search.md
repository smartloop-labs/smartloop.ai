# Web Search

:::note[In Docent and Docent Studio]
Search works the same in both. There is nothing to turn on: web search is a tool the model is offered on every turn, and it searches on its own when the answer needs information it doesn't have. Searches are included — there is no per-search charge and no monthly allowance.
:::

AI search lets a project reach current information from the web, so answers reflect the latest data rather than only the model's training data and the documents you have indexed locally. Search in Smartloop is hybrid: the web is used only to find pages relevant to your question, and everything else — reading your prompt and attachments, ranking the pages, and writing the answer — runs on local models on your device. Every answer that used search is annotated with the sites it drew from.

![A conversation answering a product question, with a REFERENCES section below the answer listing the three source sites used](web-search.png)

## Getting Started

There is nothing to set up, no API key to sign up for, and no switch to flip. Searches are proxied through Smartloop and work on every device with no per-machine configuration — whether you are signed in or not. Signing in keeps your searches in your account's activity log, alongside the rest of your activity.

:::info What it costs
Nothing. Search is included: searches aren't billed separately and don't draw down a monthly quota. The model searches as often as the question needs — a turn with three searches costs no more than a turn with one. The models, your documents, tools and skills stay free and run on your machine.
:::

## Hybrid search

In a fully cloud AI search product, your prompt, any attachments, and the surrounding context are sent to a hosted model, which searches, reads the results, and writes the answer on the provider's servers. Smartloop splits that work: the only thing that goes out is the search query, and the heavy lifting stays on your machine.

| Step | Where it runs |
| --- | --- |
| Reading your prompt and any attached image or document | On your device |
| Deciding which tools the question needs | On your device |
| Finding result links for the query | Smartloop's search endpoint — the query only |
| Fetching and ranking the candidate pages | On your device |
| Writing the answer from the top sources | On your device |

The local steps are not one large model doing everything. Each sub-task is assigned to a model suited to it — a vision model reads an attached photo, a small model picks the tools, and another writes the response — which is how the whole flow fits on an ordinary laptop. See [Model orchestration](./model-orchestration.md) for how models are chosen.

For example, attach a photo of a device and ask where to buy it and what it costs. The photo is understood on your device, a query goes out, the most relevant store and review pages are read locally, and the answer comes back with those pages listed as references. The photo itself never leaves your machine.

## Combining your data

Search is most useful alongside your own data rather than instead of it. Because a project already holds your documents, one prompt can draw on both — your documents for context, the web for what is current.

Product research is a good example. With your existing gear, specifications, or past purchases in the project, you can ask what to buy next: the assistant reads your documents to understand what you already own and what would fit, searches for current models, pricing, and reviews, and then recommends one — with the sites behind the recommendation listed underneath.

![An answer whose REFERENCES block cites a local text file alongside two websites, showing a document and web sources used together](documents-and-web.png)

## Annotated sources

When an answer draws on search results, the sources used are listed in a **REFERENCES** block beneath it. Web sources link out to the original page, so you can confirm where a claim came from and read further. Documents from your own project appear in the same block, labelled by file type and openable directly — so it is clear at a glance which parts of an answer came from your files and which came from the web.

## How it works

1. Local models read your prompt and any attachments — an image goes to a vision model. Web search is offered as a tool on every turn, and the model decides, call by call, whether the answer needs it.
2. When it does, the model writes its own search query — focused on the actual subject rather than the phrasing of your question — and calls the `web_search` tool. It can also call `web_fetch` to read a page or PDF it already has the URL of, such as a link you pasted, reading on in slices when a page is long.
3. The query goes to Smartloop's search endpoint, which returns result links. This is the only step that leaves your machine.
4. Up to ten candidate pages are fetched and converted to text on your device (HTML and PDF are both handled).
5. The candidates are re-ranked by relevance to your question, and the top three are kept as sources for the answer.
6. A local model writes the answer from those sources and lists them under **REFERENCES**.

A search that can't run never fails the turn. If the search service is unreachable or returns no results, the reason comes back as the tool's result and the model answers from what it already knows. You will see an answer without a REFERENCES block rather than an error.


## Search while coding

In [Docent](./coding.md), web search is a tool the agent reaches for while writing code, not a separate mode. A coding turn sends the agent your project's files and asks it to answer from them, with the web for what they don't tell: a library's current API, a new flag on a CLI, a breaking change in the latest release, an error message it hasn't seen. The model decides per turn whether a search is worth it, the same way it does for any other question, so a change that only touches your own code is answered without searching.

Only the search query leaves your machine. Your source files, the prompt Docent builds from them and the pages that come back stay local; the pages are fetched and ranked on your device and the answer is written by a local model. When a reply drew on the web, its sources are listed under it as references, next to any project documents it used, so you can check the docs the code was written against.

There is no search switch in the terminal: the tools are offered on every turn. (Earlier versions had a `Ctrl+S` toggle; it no longer gates anything.) `/login` signs you in — optional for search, but it keeps your searches in your account's activity log.

While a reply runs, the status line above the prompt shows each search step (searching, reading a page) and for how long.

## Privacy

Search is the one part of Smartloop that reaches off your machine, and only the query leaves it.

Smartloop does not keep the query. When you are signed in, your account records only that a search ran — when, from which app, and how many results came back — so you can spot use you do not recognize in your own activity log. Signed out, searches are anonymous. The wording, the results, and the pages behind them are never stored. The candidate pages are fetched and ranked on your device, so the sites you end up reading are not something we see either.

Nothing is metered: the activity log is for your own review, not an allowance being counted down.

## No allowance to check

Search is always available — there is no toggle to enable and no monthly count to watch. The model searches when the question needs live information and answers from its own knowledge and your documents when it doesn't. If you want sources for an answer that had none, ask it to check the web.


## Summary

AI search in Smartloop is a tool the model reaches for on its own, and it is included — no per-search charge, signed in or not. It is hybrid: the web supplies fresh, relevant pages, and local models do the rest — understanding your prompt and attachments, ranking the pages, and writing the answer. Your models, documents, and attachments stay on your device, and only the search query leaves it. The annotated references make it clear which parts of an answer came from the web.
