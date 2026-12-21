import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import iconAsset from "@/assets/bunny-boots-icon.png.asset.json";
import jarAsset from "@/assets/bunny-boots-mod.jar.asset.json";
import { CraftingGrid } from "@/components/crafting-grid";
import { compatibility, infobox, languages, mod, sections } from "@/lib/mod-data";

const TITLE = "Wiki Bunny Boots   Mod Minecraft";
const DESCRIPTION =
  "Tout savoir sur Bunny Boots, le mod Fabric de XAYWOX : fabrication, effets, réparation, enchantements, compatibilité et installation.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-12">
      <h2 className="border-b-2 border-border pb-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-foreground/90">{children}</div>
    </section>
  );
}

function DataTable({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <table className="w-full table-fixed border-collapse text-sm">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-t border-border">
            <th scope="row" className="w-[45%] bg-muted px-3 py-2 text-left align-top font-bold">
              {row.label}
            </th>
            <td className="px-3 py-2 wrap-anywhere">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const downloadButton =
  "inline-flex items-center justify-center gap-2 border-2 border-foreground/70 px-4 py-2.5 font-display text-base font-bold shadow-block transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function DownloadButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={jarAsset.url}
        download={mod.fileName}
        className={`${downloadButton} bg-primary text-primary-foreground`}
      >
        Télécharger le .jar (v{mod.version})
      </a>
      <a
        href={mod.modrinthUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${downloadButton} bg-card text-foreground`}
      >
        Voir sur Modrinth ↗
      </a>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b-4 border-primary bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <img
            src={iconAsset.url}
            alt=""
            width={40}
            height={40}
            className="pixelated size-10 shrink-0 border-2 border-foreground/70"
          />
          <a href="#top" className="min-w-0 truncate font-display text-xl font-bold text-foreground">
            Wiki {mod.name}
          </a>
          <span className="ml-auto shrink-0 bg-accent px-2 py-1 font-display text-xs text-accent-foreground">
            v{mod.version}
          </span>
        </div>
      </header>

      <div id="top" className="mx-auto grid max-w-6xl gap-10 px-4 py-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Sommaire" className="hidden lg:block">
          <div className="sticky top-24 border-2 border-border bg-card p-4">
            <p className="font-display text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Sommaire
            </p>
            <ol className="mt-3 space-y-1 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="block px-2 py-1 text-foreground/80 hover:bg-accent hover:text-accent-foreground"
                  >
                    <span className="mr-2 text-muted-foreground">{i + 1}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <main className="min-w-0">
          <p className="text-sm text-muted-foreground">Mod Minecraft · Fabric · par {mod.author}</p>
          <h1 className="mt-1 font-display text-4xl font-bold text-foreground sm:text-5xl">
            {mod.itemName}
          </h1>
          <p className="mt-1 text-muted-foreground italic">
            Nom d'origine : {mod.name}
          </p>

          <div className="mt-6 flow-root">
            <aside className="mb-6 border-2 border-border bg-card shadow-block sm:float-right sm:ml-8 sm:w-80">
              <p className="bg-primary px-3 py-2 text-center font-display text-lg font-bold text-primary-foreground">
                {mod.itemName}
              </p>
              <div className="flex justify-center bg-grass p-6">
                <img
                  src={iconAsset.url}
                  alt="Icône du mod : une paire de bottes de lapin"
                  width={128}
                  height={128}
                  fetchPriority="high"
                  className="pixelated size-32"
                />
              </div>
              <DataTable rows={infobox} />
            </aside>

            <p className="text-lg leading-relaxed">
              Les <strong>bottes de lapin</strong> sont une pièce d'armure ajoutée par le mod{" "}
              <strong>{mod.name}</strong>. Fabriquées avec des pattes de lapin : une fois aux pieds, elles te font{" "}
              <strong>sauter plus haut</strong> et <strong>courir plus vite</strong>.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/90">
              Elles se portent dans l'emplacement des bottes, comme n'importe quelle autre paire, et
              leurs bonus restent actifs tant qu'elles sont équipées.
            </p>
            <div className="mt-6">
              <DownloadButtons />
            </div>

            <nav aria-label="Sommaire" className="mt-6 border-2 border-border bg-card p-4 lg:hidden">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-muted-foreground">
                Sommaire
              </p>
              <ol className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-primary underline underline-offset-2">
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <Section id="obtention" title="Obtention">
            <h3 className="font-display text-xl font-bold">Fabrication</h3>
            <p>
              Il faut <strong>4 pattes de lapin</strong>, disposées comme pour toutes les autres
              bottes : deux rangées de deux, avec un vide au milieu.
            </p>
            <CraftingGrid />
            <h3 className="pt-2 font-display text-xl font-bold">Livre de recettes</h3>
            <p>
              La recette se débloque dans le livre de recettes dès que tu ramasses une patte de
              lapin.
            </p>
            <h3 className="pt-2 font-display text-xl font-bold">Mode créatif</h3>
            <p>
              Les bottes se trouvent dans l'onglet <strong>Combat</strong> de l'inventaire créatif.
            </p>
          </Section>

          <Section id="utilisation" title="Utilisation">
            <p>Équipées, les bottes de lapin apportent trois bonus :</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { big: "↑", title: "Sauts plus hauts", text: "À peu près comme l'effet Saut amélioré I." },
                { big: "+15 %", title: "Course plus rapide", text: "Vitesse de déplacement augmentée de 15 %." },
                { big: "1", title: "Point d'armure", text: "Une protection légère, pour 130 de durabilité." },
              ].map((b) => (
                <div key={b.title} className="border-2 border-border bg-card p-4 shadow-block">
                  <p className="text-3xl font-bold text-primary">{b.big}</p>
                  <p className="mt-2 font-bold">{b.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="reparation" title="Réparation">
            <p>
              Les bottes de lapin se réparent sur une <strong>enclume</strong>, avec des{" "}
              <strong>pattes de lapin</strong>.
            </p>
          </Section>

          <Section id="enchantements" title="Enchantements">
            <p>
              Elles s'enchantent comme des bottes classiques : Chute amortie, Agilité aquatique et
              tous les autres enchantements de bottes sont acceptés.
            </p>
          </Section>

          <Section id="compatibilite" title="Compatibilité">
            <div className="border-2 border-border bg-card">
              <DataTable rows={compatibility} />
            </div>
          </Section>

          <Section id="telechargement" title="Téléchargement">
            <p>
              Le mod est disponible en téléchargement direct ou sur sa page Modrinth. Version
              actuelle : <strong>{mod.version}</strong>, pour Minecraft 26.4.1 (Fabric).
            </p>
            <DownloadButtons />
          </Section>

          <Section id="installation" title="Installation">
            <ol className="list-decimal space-y-2 pl-6">
              <li>Installe Java 25 et Fabric Loader 0.20.1 (ou plus récent) pour Minecraft 26.4.1.</li>
              <li>
                Place <strong>Fabric API</strong> et le fichier du mod dans le dossier{" "}
                <code className="bg-muted px-1.5 py-0.5 text-sm">mods</code>.
              </li>
              <li>
                En multijoueur, le mod doit être installé à la fois sur le serveur et chez chaque
                joueur.
              </li>
              <li>Lance le jeu : les bottes apparaissent dans l'onglet Combat.</li>
            </ol>
          </Section>

          <Section id="langues" title="Langues">
            <p>Le mod est traduit en {languages.length} langues :</p>
            <ul className="flex flex-wrap gap-2">
              {languages.map((l) => (
                <li key={l} className="border border-border bg-secondary px-2.5 py-1 text-sm text-secondary-foreground">
                  {l}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="credits" title="Crédits et licence">
            <p>
              Mod et textures par <strong>{mod.author}</strong>.
            </p>
            <p className="text-sm text-muted-foreground">
              Police du site : « Minecraft » d'Idrees Hassan, sous licence SIL Open Font License 1.1.
            </p>
            <p>
              Tous droits réservés. Le mod peut être téléchargé et utilisé pour jouer, mais il ne
              peut pas être copié, modifié ni redistribué sans l'autorisation écrite de {mod.author}.
            </p>
          </Section>

          <footer className="mt-16 border-t-2 border-border pt-6 text-sm text-muted-foreground">
            <p>
              Wiki {mod.name} · © 2026 {mod.author}. Ce site n'est pas affilié à Mojang ni à
              Microsoft.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
