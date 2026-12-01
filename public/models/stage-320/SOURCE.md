# Stage 320 model provenance

Retrieved 2026-11-17 from the public viewer on the JBL product page supplied by the website owner:
https://vn.jbl.com/loudspeakers/PARTYBOX-STAGE-320.html

The page embeds Huemen SKU `4mt2iogz2fj3gx5os7dr`.
Public metadata: https://api.huemenar.com/api/arplayer/skus/4mt2iogz2fj3gx5os7dr/
GLB: https://ar.huemenar.com/media/assets/jbl/partybox-stage-320/black/partybox-stage-320-android-ar-asset.glb

Original binary, 9,880,936 bytes. No geometry, textures or scale changed. Copyright remains with its owners; this record identifies provenance and does not assert an open-source asset license or endorsement by JBL.

Rendered bounds in model-viewer4.4.0: x0.334754898m, y1.042910163m, z0.386018567m. The handle is extended. Manufacturer dimensions on the product page: width0.335m, height0.67m, depth0.385m. Do not shrink the whole model to0.67m: this would make its width/depth wrong.

360 viewing is enabled. AR remains disabled pending confirmation of real dimensions with the handle extended or a correctly scaled model with handle retracted. The USDZ returned by this SKU has a different product name (`jbl-wave-beam-2-black-ios-ar-asset.usdz`) and was deliberately not included. When AR is enabled after verification, model-viewer can generate Quick Look from GLB or use an independently validated USDZ.

SHA-256 GLB: 3e7ec221d6525960f21b5d310cd087d8d29baf65eb61e5644926b5b4f3eea822

## Web delivery variant

Generated from the original GLB with glTF Transform CLI 4.5.1 (`optimize --texture-compress webp`). Original retained for provenance. Meshopt geometry compression, simplified geometry and WebP textures; scale unchanged.

Web asset: `stage-320-web-53c0aff8526c.glb` (1778808 bytes). SHA-256: 53c0aff8526c36a882e3b0d6db95208ce7579b3e1a7a4bb0bd3fd041ee18e83a.

Reproduce with `npm exec --yes --package=@gltf-transform/cli@4.5.1 -- gltf-transform optimize public/models/stage-320/stage-320.glb /tmp/stage-320-web.glb --texture-compress webp`. Name delivery assets with the first 12 SHA-256 characters, then update `src/data/product-3d.ts`; versioned delivery assets receive immutable cache headers. The Meshopt 1.2.0 decoder and MIT license are bundled under `public/models/decoders/` so the model does not need a third-party decoder host.
