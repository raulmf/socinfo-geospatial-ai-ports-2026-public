# Geospatial AI in ports and maritime operations

[![Presentation · 20 slides](presentation.svg)](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/) [![Video · 13 demos](video.svg)](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#videos)

**Raúl Martínez Fernández · Solution Engineer, Esri España**  
Presented at [SOCINFO Digital’s conference on automation, AI and cybersecurity in ports](https://socinfodigital.es/2026/04/14/transformacion-digital-del-sector-portuario-automatizacion-ia-y-ciberseguridad/), INAP, Madrid, 30 April 2026.

[Explore the Spanish presentation](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/) · [Browse all video demos](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#videos) · [Download the Spanish PowerPoint, 41 MB](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/GeoIA-Socinfo-2026.pptx)

[![Opening slide showing a port with vessels, infrastructure and sensor readings](slides/t1.jpg)](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#1)

## What the slides demonstrate

How can port teams find vessels in radar imagery, estimate the volume of a stockpile or decide where to dredge next? This talk follows three ways of working with spatial data. **Geospatial AI** extracts features and predicts change. **Assistants** help people query maps and inspect assets. **Agents** connect those questions to geographic tools and data.

## Start with a port decision

| Question | Where to explore |
| --- | --- |
| Which models can I use with my imagery? | [Pretrained models and the ArcGIS catalog, slides 3–5](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#3) |
| What can a drone or radar satellite tell me about a port? | [3D capture and Sentinel-1 vessel detection, slides 6–7](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#6) |
| How much bulk material is on the quay? | [Segmentation and volume estimates, slide 8](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#8) |
| Where could sediment build up? | [Time series and dredging, slides 9–10](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#9) |
| Can an assistant help assess asset condition? | [Map queries and maintenance, slides 11–12](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#11) |
| How does an agent use a geographic tool? | [Agent concepts, MCP and Copilot Studio, slides 13–19](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#13) |

## Two demonstrations to try

**Sediment and dredging.** On [slide 10](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#10), select **Batimetría** to compare changes in the riverbed. Purple shows accumulation, green shows loss and white indicates little change. Then open **Volumen de sedimento** to see how the results can inform a dredging estimate.

**Connecting an agent to GIS.** Start on [slide 15](https://raulmf.github.io/socinfo-geospatial-ai-ports-2026-public/#15). Follow the five short recordings to compare a coordinate query before and after connecting ArcGIS Enterprise through the Model Context Protocol (MCP).

## Using the viewer

The website and slides are in Spanish. Search the index by topic or slide number, or choose **Vídeos** for slides with demos. Select a thumbnail, then use the arrow keys or swipe to move between slides. Press **I** for the index, **F** for full screen or **Esc** to leave a video. A URL ending in `#10` opens slide 10 directly.

## Files and sources

The web viewer uses the [organizer’s PDF](https://socinfodigital.es/wp-content/uploads/2026/04/4.-ESRI_IA_GeoEspacial_Sector_Portuario.pdf) for the 20 slide layouts. The speaker’s PowerPoint supplied ten recordings and three animated images, converted to MP4 for on-demand playback. The downloadable PowerPoint is an optimized copy with compressed images and media. Browser and taskbar areas are masked in the Copilot Studio examples.

GitHub Pages serves the root of `main`. To run locally, use `python -m http.server 8000 --bind 127.0.0.1` from the repository root and open [localhost:8000](http://localhost:8000/). Edit `app.js` to update search terms, slide titles and demo links.
