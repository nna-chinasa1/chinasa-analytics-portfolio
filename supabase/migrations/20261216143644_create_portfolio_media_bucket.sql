/*
# Create media storage bucket for portfolio uploads

1. Purpose
   Provides file storage for the portfolio website so photos, the CV,
   gallery images, and certificate files can be uploaded through the admin
   dashboard without editing code.

2. New Objects
   - Storage bucket `portfolio-media` (public read), used for:
     - "Homepage Professional Portrait" photo
     - "About Me Professional Photograph" photo
     - Project cover images and dashboard screenshots
     - Gallery images
     - Certificate images/PDFs
     - CV document

3. Security
   - Public READ on all files in the bucket (the site displays them to
     visitors).
   - WRITE operations (insert/update/delete) restricted to authenticated
     admin users, checked server-side by the is_admin() function.
   - Bucket size limit 10 MB per file; common image, PDF, and document
     MIME types allowed.

4. Important Notes
   - The CV download button points at the file the owner uploads here
     (e.g. cv/nna-chinasa-promise-cv.pdf) once set in site settings.
*/

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  10485760,
  ARRAY[
    'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read of all files
DROP POLICY IF EXISTS "Public read portfolio media" ON storage.objects;
CREATE POLICY "Public read portfolio media"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'portfolio-media');

-- Admin-only writes
DROP POLICY IF EXISTS "Admin insert portfolio media" ON storage.objects;
CREATE POLICY "Admin insert portfolio media"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admin update portfolio media" ON storage.objects;
CREATE POLICY "Admin update portfolio media"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'portfolio-media' AND public.is_admin())
WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admin delete portfolio media" ON storage.objects;
CREATE POLICY "Admin delete portfolio media"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'portfolio-media' AND public.is_admin());
