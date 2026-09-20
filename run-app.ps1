# Language ids come from the registry (app/data/languages.ts), the single source of
# truth for supported languages, so a newly added language is picked up here too.
$langs = @(node -e "import('./app/data/languages.ts').then(m => console.log(m.languages.map(l => l.id).join('\n')))")
if ($LASTEXITCODE -ne 0 -or $langs.Count -eq 0) {
    Write-Error "Could not read the language list from app/data/languages.ts"
    exit 1
}

# One run per language so a failure in one (the clips come from a network call)
# is reported by name and does not stop the others.
$failed = @()
foreach ($lang in $langs) {
    Write-Host "=== npm run audio -- --lang $lang ==="
    npm run audio -- --lang $lang
    if ($LASTEXITCODE -ne 0) { $failed += $lang }
}
if ($failed.Count -gt 0) {
    Write-Warning "Audio generation failed for: $($failed -join ', '). Re-run to retry; cards without a clip fall back to Web Speech."
}

npm run build
npx next dev -H 0.0.0.0 -p 3001
