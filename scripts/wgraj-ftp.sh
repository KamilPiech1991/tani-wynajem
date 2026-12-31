#!/usr/bin/env bash
# Wgrywa dist/ na hosting przez szyfrowany FTP. Starego WordPressa przenosi do zablokowanego folderu, niczego nie kasuje.
# Użycie: scripts/wgraj-ftp.sh sprawdz|wgraj   (zmienne: FTP_HOST, FTP_USER, FTP_PASSWORD, FTP_DIR)
# Logi są publiczne, dlatego nie wypisujemy nazw plików z serwera.
set -euo pipefail
export LC_ALL=C.UTF-8   # polskie znaki w nazwach plików
tryb="${1:-}"
[[ "$tryb" == sprawdz || "$tryb" == wgraj ]] || { echo "Podaj tryb: sprawdz albo wgraj"; exit 2; }
for z in FTP_HOST FTP_USER FTP_PASSWORD FTP_DIR; do
  [[ -n "${!z:-}" ]] || { echo "BŁĄD: brakuje sekretu $z"; exit 2; }
done
[[ "$FTP_HOST$FTP_USER$FTP_DIR" != *[\"\\\;\`\$[:cntrl:]]* ]] || { echo "BŁĄD: niedozwolony znak w FTP_HOST, FTP_USER lub FTP_DIR"; exit 2; }
export LFTP_PASSWORD="$FTP_PASSWORD"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT

ftp_cmd() {
  { cat <<CFG
set cmd:fail-exit yes
set file:charset UTF-8
set ftp:charset UTF-8
set ftp:ssl-force yes
set ftp:ssl-protect-data yes
set ssl:verify-certificate yes
set net:max-retries 3
set net:timeout 30
open --env-password -u "$FTP_USER" "$FTP_HOST"
cd "${katalog:-$FTP_DIR}"
CFG
    cat; } > "$tmp/polecenia"
  lftp --norc -f "$tmp/polecenia"
}

katalog=/ ftp_cmd < /dev/null || {
  echo "BŁĄD: nie udało się połączyć. Sprawdź FTP_HOST (nazwa musi pasować do certyfikatu serwera), FTP_USER i FTP_PASSWORD."; exit 1; }
# spis <folder> <plik wynikowy>: same nazwy, po jednej w wierszu
spis() {
  echo "cls -1a --quiet $1" | ftp_cmd > "$tmp/surowe" || return 1
  sed -E 's/\r$//; s#[/@*]$##; s#.*/##' "$tmp/surowe" > "$tmp/nazwy"
  grep -vxE '\.{0,2}' "$tmp/nazwy" > "$2" || true
}
spis "" "$tmp/lista" || { echo "BŁĄD: logowanie działa, ale folder z FTP_DIR nie istnieje."; exit 1; }
jest() { grep -qxF -- "$1" "$tmp/lista"; }

wp='^(wp-admin|wp-includes|wp-content|wp-[a-z0-9-]+\.php|index\.php|xmlrpc\.php|license\.txt|readme\.html)$'
# Plik, który ma tylko WordPress Tani Wynajem. Chroni inne strony na tym samym koncie.
znak_folder=wp-content/uploads/2023/02
znak_plik=Tani-wynajem-ozonatora.webp
# Nowa strona na początku: po przerwanym sprzątaniu mogą obok niej leżeć resztki WordPressa.
if jest wyslij.php && jest dziekujemy; then stan=nowa
elif jest wp-config.php && jest wp-includes; then
  echo "cls -1 --quiet $znak_folder/" | ftp_cmd > "$tmp/znak" 2>/dev/null || true
  # Przez plik, nie potok: "grep -q" kończy się po trafieniu, a pipefail zamieniłby to w błąd.
  sed -E 's/\r$//; s#.*/##' "$tmp/znak" > "$tmp/znak_nazwy"
  if ! grep -qxF "$znak_plik" "$tmp/znak_nazwy"; then
    echo "PRZERWANE: w FTP_DIR jest WordPress innej strony niż Tani Wynajem. Nic nie zmieniono. Popraw FTP_DIR."; exit 1; fi
  stan=wordpress
else echo "PRZERWANE: w FTP_DIR nie ma ani WordPressa, ani nowej strony. To prawdopodobnie zły folder."; exit 1; fi

[[ $stan == wordpress ]] && echo "Połączenie działa. W folderze jest stary WordPress Tani Wynajem." || echo "Połączenie działa. W folderze jest już nowa strona."
for f in index.html wyslij.php .htaccess 404.html dziekujemy/index.html; do
  [[ -f "dist/$f" ]] || { echo "PRZERWANE: w dist/ brakuje $f"; exit 1; }
done
# Nazwy, które są i na serwerze, i w nowej stronie. .well-known zostaje (certyfikat SSL), .htaccess obsługujemy osobno.
ls -A dist | grep -vxE '\.htaccess|\.well-known' > "$tmp/nowe"
: > "$tmp/kolizje"
[[ $stan == nowa ]] || grep -xFf "$tmp/nowe" "$tmp/lista" > "$tmp/kolizje" || true
grep -E "$wp" "$tmp/lista" > "$tmp/stare" || true
grep -E '^_stary-wordpress-[0-9a-f]+$' "$tmp/lista" > "$tmp/kopie" || true
echo "Elementy WordPressa do przeniesienia do kopii: $(wc -l < "$tmp/stare")"
echo "Inne pliki o nazwach z nowej strony (też trafią do kopii): $(wc -l < "$tmp/kolizje")"
echo "Wszystkich elementów w folderze: $(wc -l < "$tmp/lista")"
if [[ $tryb == sprawdz ]]; then echo "Tryb sprawdz: nic nie zmieniono."; exit 0; fi

# --- Kopia: przeniesienie w obrębie serwera. Nazwy folderu nie wypisujemy, bo logi są publiczne.
kopia=""; : > "$tmp/w_kopii"
if [[ -s "$tmp/kopie" ]]; then read -r kopia < "$tmp/kopie"; spis "$kopia/" "$tmp/w_kopii"
elif [[ $stan == wordpress || -s "$tmp/stare" ]]; then
  kopia="_stary-wordpress-$(od -An -N6 -tx1 /dev/urandom | tr -d ' \n')"
  echo "mkdir $kopia" | ftp_cmd > /dev/null
fi
w_kopii() { grep -qxF -- "$1" "$tmp/w_kopii"; }
# przenies <plik z nazwami>: nigdy nie nadpisuje niczego, co już jest w kopii
przenies() {
  : > "$tmp/ruchy"
  while read -r n; do
    if w_kopii "$n"; then echo "PRZERWANE: element jest już w kopii, nie nadpisuję go."; exit 1; fi
    echo "mv \"$n\" \"$kopia/$n\"" >> "$tmp/ruchy"
  done < "$1"
  if [[ -s "$tmp/ruchy" ]]; then ftp_cmd < "$tmp/ruchy" > /dev/null; fi
}
if [[ -n "$kopia" ]] && ! w_kopii .htaccess; then
  printf '%s\n' '<IfModule mod_authz_core.c>' 'Require all denied' '</IfModule>' '<IfModule !mod_authz_core.c>' 'Order deny,allow' 'Deny from all' '</IfModule>' > "$tmp/blokada"
  echo "put \"$tmp/blokada\" -o \"$kopia/.htaccess\"" | ftp_cmd
fi
# Znacznik: po nim pliki o nazwach z nowej strony są już nasze, więc ponowne uruchomienie ich nie przenosi.
if [[ $stan == wordpress ]] && ! w_kopii kolizje-przeniesione.txt; then
  przenies "$tmp/kolizje"
  echo tak > "$tmp/znacznik"
  echo "put \"$tmp/znacznik\" -o \"$kopia/kolizje-przeniesione.txt\"" | ftp_cmd
fi

# --- Nowe pliki. Po wgraniu porównujemy rozmiary i ucięte wgrywamy ponownie; bez pełnej zgodności nie przełączamy strony.
lustro='mirror -R --no-perms --ignore-time --exclude ^\.htaccess$'
zgodne=nie
for proba in 1 2 3 4 5 6 7 8; do
  echo "$lustro dist/ ." | ftp_cmd
  # Lustro porównuje tylko rozmiary, więc zmianę bez różnicy w długości by pominęło. Pliki tekstowe wgrywamy zawsze.
  [[ $proba -gt 1 ]] || (cd dist && find . -type f \( -name '*.html' -o -name '*.php' -o -name '*.txt' -o -name '*.xml' -o -name '*.json' \) -printf 'put "dist/%P" -o "%P"\n') | ftp_cmd > /dev/null
  echo "$lustro --dry-run dist/ ." | ftp_cmd > "$tmp/roznice"
  if [[ ! -s "$tmp/roznice" ]]; then zgodne=tak; break; fi
  echo "Próba $proba: niepełne pliki: $(wc -l < "$tmp/roznice"). Ponawiam."
done
[[ $zgodne == tak ]] || { echo "PRZERWANE: część plików nie wgrała się w całości. Strona nie została przełączona, uruchom automat ponownie."; exit 1; }
echo "Nowe pliki wgrane i sprawdzone."

# --- Przełączenie: index.php i .htaccess w jednym połączeniu, potem reszta WordPressa.
{ if jest index.php; then echo "mv index.php $kopia/index.php"; fi
  if [[ -n "$kopia" ]] && jest .htaccess && ! w_kopii htaccess-stary.txt; then echo "mv .htaccess $kopia/htaccess-stary.txt"; fi
  echo 'put dist/.htaccess -o .htaccess'; } | ftp_cmd > /dev/null
echo "Strona przełączona na nową wersję."
grep -vxF index.php "$tmp/stare" > "$tmp/reszta" || true
przenies "$tmp/reszta"

# --- Kontrola końcowa
spis "" "$tmp/lista"
if grep -qE "$wp" "$tmp/lista"; then echo "BŁĄD: część plików WordPressa została na miejscu. Uruchom automat ponownie."; exit 1; fi
if [[ -n "$kopia" ]]; then
  spis "$kopia/" "$tmp/w_kopii"
  while read -r n; do w_kopii "$n" || { echo "BŁĄD: w kopii brakuje przeniesionego elementu."; exit 1; }; done < "$tmp/stare"
  echo "Stary WordPress jest w folderze kopii (nazwa zaczyna się od _stary-wordpress-). Baza danych bez zmian."
fi
echo "Gotowe."
