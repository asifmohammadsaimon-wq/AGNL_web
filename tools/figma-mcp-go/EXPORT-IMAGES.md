# Exporting raw images from Figma (not page screenshots)

Use `save_screenshots` on **RECTANGLE nodes** that contain image fills — not on FRAMEs or full page frames.

## Rules

1. Find image nodes with `search_nodes` (query: `image`, `pexels`, `imgi`, etc.) inside the page frame.
2. Export only `type: RECTANGLE` nodes — these are the embedded photos/graphics.
3. Do **not** export parent FRAMEs, SECTIONs, or full page frames (those are screenshots).
4. Use `scale: 2` for retina quality.
5. Save to `public/<page-folder>/` with descriptive filenames.

## Example MCP call

```json
{
  "items": [
    {
      "nodeId": "5187:9744",
      "outputPath": "/path/to/public/projects/agrigate-farms/hero-chick-hand.png",
      "scale": 2
    }
  ]
}
```

## Good vs bad targets

| Good (raw image) | Bad (screenshot) |
|------------------|------------------|
| `image 186` RECTANGLE | `Agrigate Farm Limited` FRAME |
| `pexels-nc-farm...` RECTANGLE | `Component 90` FRAME |
| `imgi_63_indoors...` RECTANGLE | Full page frame `5095:8180` |
