/**
 * Independent extraction of a .docx's visible text from its raw OOXML.
 *
 * The extraction pipeline gets paragraphs through dsh-table-ingest. This helper
 * reads `word/document.xml` directly from the zip container so a quoted sentence
 * can be checked against the original file instead of only against the reader's
 * already-split paragraphs.
 */

import { inflateRawSync } from 'node:zlib'

const EOCD_SIGNATURE = 0x06054b50
const CENTRAL_SIGNATURE = 0x02014b50

function decodeEntities(text: string): string {
  return text
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#([0-9]+);/g, (_, dec: string) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

function xmlText(xml: string): string {
  return decodeEntities(
    xml
      .replace(/<w:(?:br|cr)\b[^>]*\/>/g, '\n')
      .replace(/<w:tab\b[^>]*\/>/g, '\t')
      .replace(/<\/w:p>/g, '\n')
      .replace(/<[^>]+>/g, ''),
  )
}

function findEntry(buffer: Buffer, wanted: string): { method: number; data: Buffer } | undefined {
  let eocd = -1
  for (let index = buffer.length - 22; index >= Math.max(0, buffer.length - 65557); index--) {
    if (buffer.readUInt32LE(index) === EOCD_SIGNATURE) { eocd = index; break }
  }
  if (eocd < 0) return undefined
  const count = buffer.readUInt16LE(eocd + 10)
  let offset = buffer.readUInt32LE(eocd + 16)
  for (let entry = 0; entry < count; entry++) {
    if (offset + 46 > buffer.length || buffer.readUInt32LE(offset) !== CENTRAL_SIGNATURE) return undefined
    const method = buffer.readUInt16LE(offset + 10)
    const compressedSize = buffer.readUInt32LE(offset + 20)
    const nameLength = buffer.readUInt16LE(offset + 28)
    const extraLength = buffer.readUInt16LE(offset + 30)
    const commentLength = buffer.readUInt16LE(offset + 32)
    const localOffset = buffer.readUInt32LE(offset + 42)
    const name = buffer.subarray(offset + 46, offset + 46 + nameLength).toString('utf8')
    if (name === wanted) {
      if (localOffset + 30 > buffer.length) return undefined
      const localNameLength = buffer.readUInt16LE(localOffset + 26)
      const localExtraLength = buffer.readUInt16LE(localOffset + 28)
      const start = localOffset + 30 + localNameLength + localExtraLength
      return { method, data: buffer.subarray(start, start + compressedSize) }
    }
    offset += 46 + nameLength + extraLength + commentLength
  }
  return undefined
}

/**
 * Extract visible text from a .docx by inflating word/document.xml directly.
 * @param buffer - raw .docx bytes.
 * @returns document text, or undefined when the container is not a readable docx.
 */
export function rawDocxText(buffer: Buffer): string | undefined {
  try {
    const entry = findEntry(buffer, 'word/document.xml')
    if (entry === undefined) return undefined
    if (entry.method !== 0 && entry.method !== 8) return undefined
    const xml = (entry.method === 8 ? inflateRawSync(entry.data) : entry.data).toString('utf8')
    return xmlText(xml)
  } catch {
    return undefined
  }
}

/** Remove whitespace for a formatting-insensitive exact comparison. */
export function normaliseForVerification(text: string): string {
  return text.replace(/\s+/gu, '')
}
