/**
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { parse } from '@vue/compiler-sfc';
import fs from 'node:fs';
import path from 'node:path';

// Matches :class="..." or class="..." containing hardcoded hex values
const CLASS_WITH_HEX_REGEX = /:?class="([^"]*#[0-9A-Fa-f]{6}[^"]*)"/g;

async function validateComponent(filePath) {
  const code = fs.readFileSync(filePath, 'utf-8');
  const filename = path.basename(filePath);

  try {
    const { descriptor, errors } = parse(code, { filename });

    if (errors.length > 0) {
      console.error("❌ PARSE ERROR:", errors[0].message);
      process.exit(1);
    }

    console.log("🔍 Scanning SFC blocks...");

    // Check 1: defineProps<T>() with a TypeScript generic (requires <script setup lang="ts">)
    const scriptContent = descriptor.scriptSetup?.content ?? descriptor.script?.content ?? '';
    const hasDefineProps = /defineProps\s*</.test(scriptContent);

    // Check 2: No hardcoded hex values in template class bindings
    const templateContent = descriptor.template?.content ?? '';
    const hexMatches = [...templateContent.matchAll(CLASS_WITH_HEX_REGEX)];

    console.log(`--- Validation for: ${filename} ---`);

    if (hasDefineProps) {
      console.log("✅ defineProps<T>() with TypeScript interface found.");
    } else {
      console.error("❌ MISSING: defineProps<T>() with a TypeScript generic interface.");
    }

    if (hexMatches.length === 0) {
      console.log("✅ No hardcoded hex values found.");
    } else {
      console.error(`❌ STYLE: Found ${hexMatches.length} hardcoded hex code(s) in class bindings.`);
      hexMatches.forEach(m => console.error(`   - ${m[0]}`));
    }

    if (hasDefineProps && hexMatches.length === 0) {
      console.log("\n✨ COMPONENT VALID.");
      process.exit(0);
    } else {
      console.error("\n🚫 VALIDATION FAILED.");
      process.exit(1);
    }
  } catch (err) {
    console.error("❌ PARSE ERROR:", err.message);
    process.exit(1);
  }
}

validateComponent(process.argv[2]);
