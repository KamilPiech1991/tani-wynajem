#!/usr/bin/env bash
# Wgrywa dist/ na hosting przez szyfrowany FTP i usuwa starego WordPressa.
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
echo 'cls -1a --quiet' | ftp_cmd > "$tmp/surowe" || {
  echo "BŁĄD: logowanie działa, ale folder z FTP_DIR nie istnieje."; exit 1; }
sed -E 's/\r$//; s#[/@*]$##; s#^\./##' "$tmp/surowe" | grep -vxE '\.{0,2}' > "$tmp/lista" || true
jest() { grep -qxF -- "$1" "$tmp/lista"; }

wp='^(wp-admin|wp-includes|wp-content|wp-[a-z0-9-]+\.php|index\.php|xmlrpc\.php|license\.txt|readme\.html)$'
# Plik, który ma tylko WordPress Tani Wynajem. Chroni inne strony na tym samym koncie.
znak_folder=wp-content/uploads/2023/02
znak_plik=Tani-wynajem-ozonatora.webp
# Nowa strona na początku: po przerwanym sprzątaniu mogą obok niej leżeć resztki WordPressa.
if jest wyslij.php && jest dziekujemy; then stan=nowa
elif jest wp-config.php && jest wp-includes; then
  echo "cls -1 --quiet $znak_folder/" | ftp_cmd > "$tmp/znak" 2>/dev/null || true
  if ! sed -E 's/\r$//; s#.*/##' "$tmp/znak" | grep -qxF "$znak_plik"; then
    echo "PRZERWANE: w FTP_DIR jest WordPress innej strony niż Tani Wynajem. Nic nie zmieniono. Popraw FTP_DIR."; exit 1; fi
  stan=wordpress
else echo "PRZERWANE: w FTP_DIR nie ma ani WordPressa, ani nowej strony. To prawdopodobnie zły folder."; exit 1; fi

[[ $stan == wordpress ]] && echo "Połączenie działa. W folderze jest stary WordPress Tani Wynajem." || echo "Połączenie działa. W folderze jest już nowa strona."
echo "Elementy WordPressa do usunięcia: $(grep -cE "$wp" "$tmp/lista" || true)"
echo "Pozostałe elementy, których automat nie usunie: $(grep -cvE "$wp" "$tmp/lista" || true)"
if [[ $tryb == sprawdz ]]; then echo "Tryb sprawdz: nic nie zmieniono."; exit 0; fi

for f in index.html wyslij.php .htaccess 404.html dziekujemy/index.html; do
  [[ -f "dist/$f" ]] || { echo "PRZERWANE: w dist/ brakuje $f"; exit 1; }
done

# Kolejność: najpierw nowe pliki, potem przełączenie strony, na końcu sprzątanie.
# Po wgraniu porównujemy rozmiary. Ucięte pliki wgrywamy ponownie; bez pełnej zgodności nie ruszamy starej strony.
lustro='mirror -R --no-perms --ignore-time --exclude ^\.htaccess$'
zgodne=nie
for proba in 1 2 3 4 5 6 7 8; do
  echo "$lustro dist/ ." | ftp_cmd
  echo "$lustro --dry-run dist/ ." | ftp_cmd > "$tmp/roznice"
  if [[ ! -s "$tmp/roznice" ]]; then zgodne=tak; break; fi
  echo "Próba $proba: niepełne pliki: $(wc -l < "$tmp/roznice"). Ponawiam."
done
[[ $zgodne == tak ]] || { echo "PRZERWANE: część plików nie wgrała się w całości. Stara strona nie została ruszona."; exit 1; }
echo "Nowe pliki wgrane i sprawdzone."
{ if jest index.php; then echo 'rm index.php'; fi
  echo 'put dist/.htaccess -o .htaccess'; } | ftp_cmd
echo "Strona przełączona na nową wersję."
# wp-config.php na końcu: gdy sprzątanie się przerwie, kolejne uruchomienie nadal rozpozna folder.
grep -E "$wp" "$tmp/lista" | grep -vxE 'index\.php|wp-config\.php' | while read -r n; do
  case "$n" in *.*) echo "rm \"$n\"";; *) echo "rm -r \"$n\"";; esac
done > "$tmp/usun" || true
if jest wp-config.php; then echo 'rm wp-config.php' >> "$tmp/usun"; fi
if [[ -s "$tmp/usun" ]]; then ftp_cmd < "$tmp/usun"; echo "Stary WordPress usunięty."; fi
echo "Gotowe."
