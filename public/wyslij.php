<?php
// Odbiera formularz „zgloszenie” i wysyła go mailem. Działa na hostingu z PHP (na Netlify formularz obsługuje Netlify Forms).
const ODBIORCA = 'kontakt@tani-wynajem.com.pl';

function pole(string $nazwa, int $limit, bool $wiele_linii = false): string {
    $v = $_POST[$nazwa] ?? '';
    if (!is_string($v)) return '';
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    $v = preg_replace($wiele_linii ? '/[^\P{C}\n\t]/u' : '/[\p{C}\p{Z}]+/u', $wiele_linii ? '' : ' ', $v) ?? '';
    return trim(preg_match('/^.{0,' . $limit . '}/us', $v, $m) ? $m[0] : '');
}

function blad(int $kod, string $tekst): void {
    http_response_code($kod);
    header('Content-Type: text/html; charset=utf-8');
    header('X-Robots-Tag: noindex');
    echo '<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nie wysłano zgłoszenia | Tani Wynajem</title>'
       . '<style>body{margin:0;min-height:100vh;display:flex;align-items:center;background:#061014;color:#f6f7f2;font-family:Verdana,sans-serif}main{max-width:640px;margin:auto;padding:24px}p{color:#c7d0d1;line-height:1.6}a{color:#d9ff42}</style></head>'
       . '<body><main><h1>Nie udało się wysłać zgłoszenia</h1><p>' . $tekst . '</p><p>Zadzwoń: <a href="tel:+48505370405">+48 505 370 405</a> albo <a href="/kontakt/">wróć do formularza</a>.</p></main></body></html>';
    exit;
}

function dziekujemy(): void {
    header('Location: /dziekujemy/', true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /kontakt/', true, 303);
    exit;
}

// Pole-pułapka: człowiek go nie widzi, więc wypełnia je tylko bot.
if (!empty($_POST['bot-field'])) dziekujemy();

$imie = pole('imie', 100);
$telefon = pole('telefon', 40);
$adres = pole('adres', 200);
$wiadomosc = pole('wiadomosc', 3000, true);

if ($imie === '' || strlen(preg_replace('/\D/', '', $telefon)) < 7) {
    blad(422, 'Podaj imię i poprawny numer telefonu, żebyśmy mogli oddzwonić.');
}

$tresc = "Nowe zgłoszenie ze strony tani-wynajem.com.pl\n\n"
    . "Imię: $imie\nTelefon: $telefon\nAdres lub dzielnica: " . ($adres ?: '-') . "\n\n"
    . "Czego potrzebuje:\n" . ($wiadomosc ?: '-') . "\n\n"
    . 'Wysłano: ' . (new DateTime('now', new DateTimeZone('Europe/Warsaw')))->format('d.m.Y H:i') . "\n";

$naglowki = implode("\r\n", [
    'From: Tani Wynajem <' . ODBIORCA . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
]);
// Dane od użytkownika trafiają tylko do treści, nigdy do nagłówków.
$temat = '=?UTF-8?B?' . base64_encode('Zgłoszenie ze strony Tani Wynajem') . '?=';

if (!mail(ODBIORCA, $temat, chunk_split(base64_encode($tresc)), $naglowki, '-f' . ODBIORCA)) {
    blad(500, 'Wystąpił problem po naszej stronie.');
}
dziekujemy();
