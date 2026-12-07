"""Package the AI-native design skill with a snapshot of the repository's design references."""

from pathlib import Path
import re
from subprocess import check_output
from zipfile import ZIP_DEFLATED, ZipFile


SKILLS = Path(__file__).resolve().parent
ROOT = SKILLS.parents[1]
NAME = "ai-native-design"
SOURCE = SKILLS / NAME
LIBRARY_PATH = f"{NAME}/references/library"
LIBRARY_FILES = (
    "DESIGN-CATALOG.md",
    "DESIGN-ICONS.md",
    "DESIGN-RESEARCH.md",
    "DESIGN-RULES-CORE.md",
    "DESIGN-RULES-PC.md",
    "DESIGN-RULES-APP.md",
    "DEMO-ASSEMBLY-HANDOFF.md",
    "docs/examples/ai-workbench-v2.html",
)


def main():
    entries = {
        f"{NAME}/{path.relative_to(SOURCE).as_posix()}": path
        for path in SOURCE.rglob("*.md")
    }
    entries.update({f"{LIBRARY_PATH}/{path}": ROOT / path for path in LIBRARY_FILES})
    gallery_path = f"{LIBRARY_PATH}/icon-gallery.html"
    entry_names = set(entries) | {gallery_path}

    for entry, source in entries.items():
        if source.suffix != ".md":
            continue
        for target in re.findall(r"\]\(([^)]+)\)", source.read_text(encoding="utf-8")):
            if target.startswith(("https://", "http://", "#")):
                continue
            target_path = (Path(entry).parent / target.split("#", 1)[0]).as_posix()
            if target_path not in entry_names:
                raise ValueError(f"Broken package reference in {entry}: {target}")

    gallery = check_output(["node", str(SKILLS / "render-icon-gallery.mjs")], cwd=ROOT)
    destination = SKILLS / f"{NAME}.zip"
    temporary = destination.with_suffix(".zip.tmp")
    try:
        with ZipFile(temporary, "w", ZIP_DEFLATED) as archive:
            for entry, source in sorted(entries.items()):
                archive.write(source, entry)
            archive.writestr(gallery_path, gallery)
        with ZipFile(temporary) as archive:
            if archive.testzip() or set(archive.namelist()) != entry_names:
                raise ValueError("Failed to verify skill archive")
        temporary.replace(destination)
    finally:
        temporary.unlink(missing_ok=True)
    print(destination)


if __name__ == "__main__":
    main()
