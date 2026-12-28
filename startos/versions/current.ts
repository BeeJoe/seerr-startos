import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { migrationWarning } from '../manifest/i18n'

const changelog =
  'https://github.com/DanCue44/Allseerr/blob/v3.5.2.35/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '#allseerr:3.5.2.35:0',
  releaseNotes: {
    en_US: `${migrationWarning.en_US}

Open **Settings → Stack** to see which apps are reachable and what needs attention. If an app was unreachable, Allseerr automatically retries affected requests up to three times once the app responds again.

In User Access, you can now control downloads for new accounts and override that choice per person and app. Existing accounts keep their permissions. Compatible apps can sign in with a one-time code. With NoBookEnds Sync 1.10.0 or later and downloads enabled, KOReader and CrossPoint can download books from Audiobookshelf.

[Full changelog](${changelog})`,
    es_ES: `${migrationWarning.es_ES}

En **Settings → Stack** puedes ver qué aplicaciones responden y qué problemas necesitan atención. Cuando una aplicación vuelve a responder, Allseerr reintenta hasta tres veces las solicitudes que no pudo enviar durante la interrupción.

En Acceso de usuarios puedes controlar las descargas de las cuentas nuevas y ajustar el permiso por persona y aplicación. Las cuentas existentes conservan sus permisos. Las aplicaciones compatibles pueden iniciar sesión con un código de un solo uso. Con NoBookEnds Sync 1.10.0 o posterior y las descargas activadas, KOReader y CrossPoint pueden descargar libros de Audiobookshelf.

[Lista de cambios](${changelog})`,
    de_DE: `${migrationWarning.de_DE}

Unter **Settings → Stack** siehst du, welche Apps erreichbar sind und wo Probleme auftreten. Sobald eine App wieder erreichbar ist, versucht Allseerr bis zu dreimal, die betroffenen Anfragen erneut zu senden.

Im Benutzerzugriff kannst du Downloads für neue Konten festlegen und die Berechtigung pro Person und App ändern. Bestehende Konten behalten ihre Rechte. Kompatible Apps können sich per Einmalcode anmelden. Mit NoBookEnds Sync ab 1.10.0 und aktivierten Downloads können KOReader und CrossPoint Bücher aus Audiobookshelf herunterladen.

[Alle Änderungen](${changelog})`,
    pl_PL: `${migrationWarning.pl_PL}

W **Settings → Stack** sprawdzisz, które aplikacje odpowiadają i jakie problemy wymagają uwagi. Gdy aplikacja znów odpowiada, Allseerr do trzech razy ponawia próby wysłania zgłoszeń, których nie udało się przekazać podczas awarii.

W ustawieniach dostępu użytkowników możesz zezwolić na pobieranie plików dla nowych kont i zmienić to uprawnienie dla każdej osoby i aplikacji. Istniejące konta zachowują uprawnienia. Zgodne aplikacje obsługują logowanie kodem jednorazowym. Po włączeniu pobierania w NoBookEnds Sync w wersji 1.10.0 lub nowszej można pobierać książki z Audiobookshelf w KOReader i CrossPoint.

[Pełna lista zmian](${changelog})`,
    fr_FR: `${migrationWarning.fr_FR}

Dans **Settings → Stack**, vous pouvez voir quelles applications répondent et quels problèmes nécessitent votre attention. Dès qu’une application répond à nouveau, Allseerr tente jusqu’à trois fois de renvoyer les demandes qui ont échoué pendant la panne.

Dans les paramètres d’accès des utilisateurs, vous pouvez régler les téléchargements pour les nouveaux comptes et adapter ce droit par personne et par application. Les comptes existants conservent leurs droits. Les applications compatibles acceptent un code de connexion à usage unique. Avec NoBookEnds Sync 1.10.0 ou version ultérieure et les téléchargements activés, KOReader et CrossPoint peuvent télécharger des livres depuis Audiobookshelf.

[Liste des changements](${changelog})`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
    other: {
      // Both volumes keep their layout. Allseerr upgrades SQLite and settings
      // with its own migrators before the web listener opens.
      '=3.5.2:0': { up: async () => {} },
    },
  },
})
