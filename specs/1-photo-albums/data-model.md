# Data Model: Photo Albums

**Feature**: Photo Albums
**Created**: 2025-11-12

## Entities

### Photo
- id: UUID (primary key)
- file_name: string
- file_path: string (if available)
- created_at: datetime
- modified_at: datetime
- exif: JSON (camera metadata)
- thumbnail_blob: BLOB or reference (stored in SQLite via sql.js)
- width: integer
- height: integer
- size_bytes: integer

### Album
- id: UUID (primary key)
- title: string (e.g., "Nov 2025")
- date_group: string (e.g., "2025-11")
- cover_photo_id: UUID (nullable)
- photo_count: integer (cached)
- position: integer (ordering index)

## Relationships

- Album.photo_ids: relation between Album and Photo (many-to-many handled by join table)

### AlbumPhoto (join table)
- id: UUID
- album_id: UUID (foreign key -> Album.id)
- photo_id: UUID (foreign key -> Photo.id)
- position: integer (ordering within album)

## Validation Rules

- Photo.created_at MUST be set from EXIF or file metadata when available
- Album.date_group MUST be normalized to YYYY-MM or YYYY-MM-DD depending on granularity
- Position fields MUST be integers >= 0

## Notes

- Thumbnail blobs should be small (configurable max size) and generated client-side
- For storage efficiency, store thumbnails as base64 or binary BLOB depending on sql.js capabilities
