import  DOMPurify  from "dompurify"

export function renderAccentMarkup(value: string) {
  return value.split(/(<accent>[^<]*<\/accent>)/gi).map((part, index) => {
    const match = /^<accent>([^<]*)<\/accent>$/i.exec(part)

    return match
      ? <span key={index} className="text-accent">{match[1]}</span>
      : part
  })
}

export function sanitizeSeriesMarkup(value: string) {
  const withAccentSpans = value.replace(
    /<accent>([^<]*)<\/accent>/gi,
    '<span class="text-accent">$1</span>',
  )

  return DOMPurify.sanitize(withAccentSpans)
}