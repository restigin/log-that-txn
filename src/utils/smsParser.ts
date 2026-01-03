/**
 * Basic rule-based SMS parser for amounts, merchant, card last digits and date.
 * This is intentionally offline and regex-driven to preserve privacy.
 */

type ParseResult = {
  amount: number
  currency?: string
  merchant?: string
  payee?: string
  account?: string
  cardLastDigits?: string
  date?: string
  raw?: string
  category?: string
} | null

const amountRegexes = [
  /(?:IN THE AMOUNT OF|AMOUNT OF|PAID)\\s*([A-Z]{3})?\\s*([0-9,]+\\.\\d{2})/i,
  /(?:PAID|IN THE AMOUNT OF)\\s*([A-Z]{3})?\\s*([0-9,]+(?:\\.\\d{2})?)/i,
  /([A-Z]{3})\\s*([0-9,]+\\.\\d{2})/i,
  /PHP\\s*([0-9,]+\\.\\d{2}|\\d+)/i,
  /([0-9,]+\\.\\d{2})\\s*(PHP|USD|EUR)?/i
]

const cardLastRegex = /(?:ENDING IN|ending in|ending in xxxx|ending in \*\*\*|ending in )\\s*[^\\d]*?(\\d{3,4})/i
const usedAtRegex = /USED AT\\s+([A-Z0-9\\.\\-_\\s]+)/i
const paidAtRegex = /paid\\s+([A-Z0-9\\.\\-_\\s\\/]+)/i
const mayaAccountRegex = /Maya account[:\\s]+([0-9\\s\\*\\-]+)/i
const dateTimeRegex1 = /ON\\s+(\\d{1,2}\\/\\d{1,2}\\/\\d{2,4})(?:\\s+AT\\s+([0-9:APMapm]+))?/i
const dateRegexShort = /(\\d{1,2}\\/\\d{1,2})(?:\\s+([0-9:APMapm]+))?/i
const fullDateRegex = /(\\d{4}-\\d{2}-\\d{2}T[0-9:.-Z]+)/

function extractAmount(text: string) {
  for (const r of amountRegexes) {
    const m = text.match(r)
    if (m) {
      const num = m.slice(1).reverse().find(g => g && /[0-9]/.test(g))
      const cur = m[1] && /^[A-Z]{3}$/.test(m[1]) ? m[1] : undefined
      if (num) {
        const clean = num.replace(/,/g, '')
        const v = parseFloat(clean)
        if (!isNaN(v)) return { amount: v, currency: cur }
      }
    }
  }
  return null
}

export function parseTransactionFromText(text: string): ParseResult {
  const t = (text || '').trim()
  if (!t) return null

  const amt = extractAmount(t)
  if (!amt) return null

  let merchant: string | undefined
  let m = t.match(usedAtRegex)
  if (m) merchant = m[1].trim()
  else {
    m = t.match(paidAtRegex)
    if (m) merchant = m[1].trim()
  }

  const cardMatch = t.match(cardLastRegex)
  const cardLast = cardMatch ? cardMatch[1] : undefined

  const maya = t.match(mayaAccountRegex)
  const account = maya ? 'Maya' : (cardLast ? `Card •••• ${cardLast}` : undefined)

  let date: string | undefined
  let d = t.match(dateTimeRegex1)
  if (d) {
    date = d[1]
    if (/^\\d{1,2}\\/\\d{1,2}\\/\\d{2}$/.test(date)) {
      const parts = date.split('/')
      date = `${parts[2].length===2 ? '20'+parts[2] : parts[2]}-${parts[0].padStart(2,'0')}-${parts[1].padStart(2,'0')}T00:00:00`
    } else if (/^\\d{1,2}\\/\\d{1,2}\\/\\d{4}$/.test(date)) {
      const parts = date.split('/')
      date = `${parts[2]}-${parts[0].padStart(2,'0')}-${parts[1].padStart(2,'0')}T00:00:00`
    }
  } else {
    const ds = t.match(dateRegexShort)
    if (ds) {
      const now = new Date()
      const parts = ds[1].split('/')
      date = `${now.getFullYear()}-${parts[0].padStart(2,'0')}-${parts[1].padStart(2,'0')}T00:00:00`
    } else {
      const full = t.match(fullDateRegex)
      if (full) date = full[1]
    }
  }

  let category: string | undefined
  if (/shoppee|shopee|amazon|lazada|shopping/i.test(t)) category = 'Shopping'
  if (/netflix|spotify|hulu|disney/i.test(t)) category = 'Subscriptions'
  if (/drug|pharmacy|mercurydrug/i.test(t)) category = 'Health'
  if (/payout|transfer|deposit/i.test(t)) category = 'Transfer'

  return {
    amount: amt.amount,
    currency: amt.currency ?? 'PHP',
    merchant: merchant?.replace(/\\s+/g,' ').trim(),
    payee: merchant?.replace(/\\s+/g,' ').trim(),
    account,
    cardLastDigits: cardLast,
    date,
    raw: t,
    category
  }
}
