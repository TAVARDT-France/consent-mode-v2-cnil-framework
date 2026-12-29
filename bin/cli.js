#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { auditHtml, auditUrl, formatMarkdown } = require('../lib/auditor');

function printHelp() {
  console.log(`
TAVARDT France — Auditeur Consent Mode v2 & RGPD & CNIL

Utilisation :
  npx @tavardt-fr/consent-mode-v2-framework <url-or-html-file> [options]

Options :
  --json       Sortie structurée en JSON
  --markdown   Sortie Markdown prête pour Pull Requests / rapports
  --strict     Retourne le code 1 si le score est inférieur à 80
  -h, --help   Affiche cette aide

Exemples :
  npx @tavardt-fr/consent-mode-v2-framework https://ag.tavardt.com/fr/
  npx @tavardt-fr/consent-mode-v2-framework ./index.html --markdown
`);
}

function printScorecard(report) {
  const barFilled = Math.round(report.score / 5);
  const bar = '#'.repeat(barFilled) + '-'.repeat(20 - barFilled);
  console.log('');
  console.log('==============================================================');
  console.log('  TAVARDT France — Auditeur Consent Mode v2 & RGPD & CNIL');
  console.log('==============================================================');
  console.log(`  Cible:  ${report.url}`);
  console.log(`  Score:   [${bar}] ${report.score}/100 (Note ${report.grade})`);
  console.log(`  Statut:  ${report.compliant ? "CONFORME (>= 80)" : "ATTENTION — RISQUE CNIL / ADS (< 80)"}`);
  console.log('--------------------------------------------------------------');
  for (const c of report.checks) {
    const badge = c.passed ? '[OK]   ' : '[FAIL] ';
    console.log(`  ${badge} ${c.label} (+${c.points} pts)`);
    console.log(`           ${c.detail}`);
  }
  console.log('--------------------------------------------------------------');
  console.log('  Validateur web: https://tools.tavardt.com/fr/validateur-consent-mode-v2-rgpd/');
  console.log('==============================================================');
  console.log('');
}

function looksLikeLocalPath(target) {
  return (
    target.startsWith('./') ||
    target.startsWith('../') ||
    target.startsWith('/') ||
    /^[a-zA-Z]:[\\/]/.test(target) ||
    /\.html?$/i.test(target)
  );
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }

  const target = args.find((a) => !a.startsWith('-'));
  if (!target) {
    console.error("Erreur : indiquez une URL ou un chemin de fichier HTML local.");
    process.exit(1);
  }

  const useJson = args.includes('--json');
  const useMarkdown = args.includes('--markdown');
  const strict = args.includes('--strict');

  let report;
  const localPath = path.resolve(process.cwd(), target);
  if (fs.existsSync(localPath) && fs.statSync(localPath).isFile()) {
    const html = fs.readFileSync(localPath, 'utf8');
    report = auditHtml(html, localPath);
  } else if (!/^https?:\/\//i.test(target) && looksLikeLocalPath(target)) {
    throw new Error("Fichier HTML local introuvable : {path}".replace('{path}', localPath));
  } else {
    report = await auditUrl(target);
  }

  if (useJson) {
    console.log(JSON.stringify(report, null, 2));
  } else if (useMarkdown) {
    console.log(formatMarkdown(report));
  } else {
    printScorecard(report);
  }

  if (strict && !report.compliant) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`Erreur lors de l'audit: ${err.message}`);
  process.exit(1);
});
