# Angular Upgrade Notes: v14 → v18

## Summary

Incremental upgrade of the dbs-banking-demo Angular project from version 14.2.0 to 18.2.x, performed in four steps through each major version.

## Pre-Upgrade State

| Package | Version |
|---------|---------|
| @angular/core | 14.2.0 (resolved 14.3.0) |
| @angular/cli | 14.2.13 |
| TypeScript | 4.7.2 (resolved 4.7.4) |
| RxJS | 7.5.0 (resolved 7.5.7) |
| zone.js | 0.11.4 (resolved 0.11.8) |
| Node.js | 22.12.0 (unsupported by Angular 14) |

## Post-Upgrade State

| Package | Version |
|---------|---------|
| @angular/core | 18.2.14 |
| @angular/cli | 18.2.21 |
| @angular-devkit/build-angular | 18.2.21 |
| TypeScript | 5.4.5 |
| RxJS | 7.8.x |
| zone.js | 0.14.10 |
| @types/jasmine | 5.x |
| jasmine-core | 5.x |
| @types/node | 18.x |
| Node.js used for upgrade | 18.20.8 |

---

## Step 1: Angular 14 → 15

### Package Changes
- `@angular/core`: 14.3.0 → 15.2.10
- `@angular/cli`: 14.2.13 → 15.2.11
- `@angular-devkit/build-angular`: 14.2.13 → 15.2.11
- `@angular/compiler-cli`: 14.3.0 → 15.2.10
- `typescript`: 4.7.4 → 4.9.5

### Automated Migrations Applied
- Updated TypeScript compiler `target` to `ES2022` and set `useDefineForClassFields: false` in `tsconfig.json`
- Removed deprecated `relativeLinkResolution` fields (none found)
- Replaced `RouterLinkWithHref` with `RouterLink` (none found)

### Configuration Changes
- **tsconfig.json**: `target` changed from `es2020` to `ES2022`, added `useDefineForClassFields: false`

### Manual Fixes Required
1. **`src/app/components/account-dashboard/account-dashboard.component.ts`**: File was truncated/incomplete in the original repo (cut off at line 32 mid-CSS). Completed the file with:
   - Full CSS styles for dashboard, balance-summary, balance-card, accounts-grid, and account-card
   - Component class with `totalBalance`, `availableCredit`, and `accounts` properties
   - Constructor injecting `BankingApiService` and `ngOnInit` lifecycle hook
2. **`@types/node`**: Added `@types/node@18.19.0` as devDependency to resolve `Symbol.dispose`/`Symbol.asyncDispose` TypeScript errors caused by incompatibility between latest `@types/node` and TypeScript 4.9

### Breaking Changes Encountered
- None specific to application code

---

## Step 2: Angular 15 → 16

### Package Changes
- `@angular/core`: 15.2.10 → 16.2.12
- `@angular/cli`: 15.2.11 → 16.2.16
- `@angular-devkit/build-angular`: 15.2.11 → 16.2.16
- `zone.js`: 0.11.8 → 0.13.3

### Automated Migrations Applied
- Guard/resolver interface deprecation migration (no changes needed)
- `moduleId` property deprecation migration (no changes needed)
- Replaced `browserTarget` with `buildTarget` in angular.json (automated by CLI)
- Removed unsupported builder options (none found)
- Replaced `defaultCollection` with `schematicCollections` (none found)

### Manual Fixes Required
- None

### Breaking Changes Encountered
- None specific to application code

---

## Step 3: Angular 16 → 17

### Package Changes
- `@angular/core`: 16.2.12 → 17.3.12
- `@angular/cli`: 16.2.16 → 17.3.17
- `@angular-devkit/build-angular`: 16.2.16 → 17.3.17
- `typescript`: 4.9.5 → 5.4.5
- `zone.js`: 0.13.3 → 0.14.10

### Automated Migrations Applied
- New control flow syntax (`@if`, `@for`, `@switch`) entity replacement for `@` and `}` characters (no changes needed)
- `TransferState`/`makeStateKey`/`StateKey` import migration (no changes needed)
- Removed unused `CompilerOption.useJit` and `CompilerOption.missingTranslation` (no changes needed)
- Updated two-way bindings with invalid expressions (no changes needed)

### Manual Fixes Required
- None

### Breaking Changes Encountered
- TypeScript major version upgrade from 4.x to 5.x (handled automatically)

---

## Step 4: Angular 17 → 18

### Package Changes
- `@angular/core`: 17.3.12 → 18.2.14
- `@angular/cli`: 17.3.17 → 18.2.21
- `@angular-devkit/build-angular`: 17.3.17 → 18.2.21
- `rxjs`: 7.5.7 → 7.8.x
- `@types/jasmine`: 4.0.x → 5.x
- `jasmine-core`: 4.3.x → 5.x
- `karma-chrome-launcher`: 3.1.x → 3.2.x
- `karma-jasmine-html-reporter`: 2.0.x → 2.1.x

### Automated Migrations Applied
- Optional `use-application-builder` migration was offered but skipped (project continues to use `@angular-devkit/build-angular:browser` builder which remains supported)

### Manual Fixes Required
1. **`karma.conf.js`**: Added `ChromeHeadlessNoSandbox` custom launcher for CI/headless test environments
2. **`src/app/app.component.spec.ts`**: Fixed pre-existing test that expected `.content span` element containing "dbs-banking-demo app is running!" — the actual template uses `.app-header h1` with "DBS Bank". Updated selector to match template.

### Breaking Changes Encountered
- None specific to application code

---

## Files Modified

| File | Changes |
|------|---------|
| `package.json` | All Angular, TypeScript, RxJS, zone.js, and test dependency versions updated |
| `package-lock.json` | Regenerated for all dependency updates |
| `tsconfig.json` | `target` → `ES2022`, added `useDefineForClassFields: false` |
| `angular.json` | `browserTarget` → `buildTarget` (automated), analytics disabled |
| `karma.conf.js` | Added `ChromeHeadlessNoSandbox` custom launcher |
| `src/app/app.component.spec.ts` | Fixed test selector to match actual template |
| `src/app/components/account-dashboard/account-dashboard.component.ts` | Completed truncated file |

## Human Decision Flags

1. **Application Builder Migration**: Angular 18 offers an optional migration to the new `application` builder (ESBuild-based). The project currently uses the `browser` builder which remains supported. Consider migrating to the `application` builder for faster builds in a future update.

2. **Standalone Components**: Angular 15+ encourages standalone components. The project uses NgModule-based architecture which continues to work. Consider migrating to standalone components in a future refactor.

3. **New Control Flow Syntax**: Angular 17+ offers `@if`, `@for`, `@switch` syntax as an alternative to `*ngIf`, `*ngFor`, `ngSwitch`. The project uses the traditional structural directives which remain supported. Consider migrating for improved readability.

4. **Zoneless Angular**: Angular 18 introduces experimental zoneless change detection. The project uses zone.js which remains the default. Consider evaluating zoneless change detection for performance improvements in a future update.

5. **Signal-based Reactivity**: Angular 16+ introduced signals as a new reactivity primitive. The project uses traditional property bindings. Consider adopting signals for improved change detection performance.

## Final Verification

- [x] `npm run build` succeeds without errors
- [x] `npm test` passes all 7 unit tests (using ChromeHeadlessNoSandbox)
- [x] No TypeScript compilation errors
- [x] package.json shows Angular 18.x versions
- [x] angular.json uses compatible builders for Angular 18
- [x] All dependencies are compatible versions
