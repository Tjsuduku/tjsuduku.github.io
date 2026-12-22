import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import type { ComponentType } from 'react'

// Loaded on its own after the page is up: only the case pages need it.
export default function Markdown({ body, Image }: { body: string; Image: ComponentType<{ src?: string; alt?: string }> }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      urlTransform={(u) => u}
      components={{ img: ({ src, alt }) => <Image src={src as string} alt={alt as string} /> }}
    >
      {body}
    </ReactMarkdown>
  )
}
