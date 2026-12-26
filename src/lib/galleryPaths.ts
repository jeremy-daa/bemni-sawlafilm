// Gallery page addresses. The page address (pageSlug) is short and readable;
// the photo files keep their original names (labelName), so image URLs never change.
// Old long addresses redirect to the short ones (src/data/gallery-redirects.json, used in next.config).

type GalleryLike = { pageSlug?: string; labelName?: string; slug: string }

export function galleryPageSlug(record: GalleryLike): string {
  return record.pageSlug || record.labelName || record.slug
}

export function galleryPath(record: GalleryLike): string {
  return `/gallery/${galleryPageSlug(record)}`
}
