# 🛸 NEON_ARCHIVE // SYSTEM_ROOT

Deployed at https://safarisu.github.io/neon-archive/

> **STATUS:** ENCRYPTED_UPLINK_ACTIVE
> **ACCESS_LEVEL:** ARCHIVIST_01
> **ENCODING:** UTF-8 (Verified)

---

## > MISSION_LOG
The **Neon Archive** is a localized database designed to capture, preserve, and display drifting digital signals from the pre-void era. This terminal serves as a central hub for ship logs, neural-link calibrations, and redacted protocols.

## > SYSTEM_SPECIFICATIONS
| MODULE | SPECIFICATION |
| :--- | :--- |
| **CORE_ENGINE** | [Astro v5.0+](https://astro.build) |
| **DATA_FORMAT** | Markdown (MDX-Ready) |
| **INTERFACE** | Retro-Futurist CSS / 2000s Terminal Aesthetic |
| **UPLINK** | GitHub Remote |

---

## > ARCHIVE_STRUCTURE
- `/src/content/stories/`: Raw data packets (Markdown files).
- `/src/pages/archive.astro`: Deep storage file-system with year-based grouping.
- `/src/pages/manifest.astro`: System specifications and biometrics.
- `/src/layouts/MainLayout.astro`: The master containment unit.

## > OPERATIONAL_PROCEDURES

### Initializing Terminal
To boot the localized environment:
```bash
npm install
npm run dev
