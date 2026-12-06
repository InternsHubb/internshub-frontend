const CLOUDINARY_VIDEO_UPLOAD_SEGMENT = '/video/upload/'

/**
 * Default Cloudinary delivery transformation for the landing walkthrough video:
 * - `f_mp4,vc_h264`: universal MP4 + H.264 (avc1) hardware-accelerated codec across all browsers
 *   (avoids HEVC/hvc1 decode issues and keeps moov faststart at byte 0)
 * - `q_auto:good`: perceptual quality optimization (cuts 96 MiB raw HEVC down to ~9.4 MiB)
 * - `w_1280,c_limit`: caps width to 720p HD matching the 1040px player stage without upscaling or cropping
 */
export const DEFAULT_VIDEO_TRANSFORMATION = 'f_mp4,vc_h264,q_auto:good,w_1280,c_limit'

/**
 * Injects Cloudinary video delivery transformations into a standard `/video/upload/` URL.
 * Non-Cloudinary URLs or URLs that already include transformations are returned unchanged.
 */
export function optimizeCloudinaryVideoUrl(
  rawUrl: string,
  transformation: string = DEFAULT_VIDEO_TRANSFORMATION,
): string {
  if (!rawUrl) return rawUrl

  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    // Relative path or non-URL string; leave untouched.
    return rawUrl
  }

  if (!parsed.hostname.endsWith('res.cloudinary.com')) {
    return rawUrl
  }

  const uploadIdx = parsed.pathname.indexOf(CLOUDINARY_VIDEO_UPLOAD_SEGMENT)
  if (uploadIdx === -1) {
    return rawUrl
  }

  const prefix = parsed.pathname.slice(0, uploadIdx + CLOUDINARY_VIDEO_UPLOAD_SEGMENT.length)
  const remainder = parsed.pathname.slice(uploadIdx + CLOUDINARY_VIDEO_UPLOAD_SEGMENT.length)
  if (!remainder) {
    return rawUrl
  }

  const firstSegment = remainder.split('/')[0] ?? ''
  // Already has transformations if the segment right after /video/upload/ is neither a version
  // token (v123456) nor the asset filename itself.
  const isVersionSegment = /^v\d+$/.test(firstSegment)
  const hasExistingTransform =
    !isVersionSegment &&
    remainder.includes('/') &&
    /(^|,)(f_|q_|vc_|w_|h_|c_|br_|sp_)/.test(firstSegment)

  if (hasExistingTransform) {
    return rawUrl
  }

  parsed.pathname = `${prefix}${transformation}/${remainder}`
  return parsed.toString()
}
