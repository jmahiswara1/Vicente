# Commit & Development Rules — Vicente

> Standar commit, branch, dan workflow untuk project Vicente.

---

## 1. Informasi Project

| Field | Value |
|---|---|
| **Project Name** | Vicente |
| **Repository** | https://github.com/jmahiswara1/Vicente.git |
| **Default Branch** | main |
| **PIC** | jmahiswara |
| **Start Date** | 2026-07-03 |
| **Tech Stack** | Next.js 16 (App Router), React 19, TypeScript, TailwindCSS 4, SQLite + Drizzle ORM, next-intl, zustand, jose, argon2 |

---

## 2. Branch Naming Convention

```
<type>/<short-description>
```

### Allowed Types:
| Prefix | Kegunaan |
|---|---|
| `feat/` | Fitur baru |
| `fix/` | Bug fix |
| `hotfix/` | Fix urgent di production |
| `chore/` | Maintenance, dependency update |
| `docs/` | Dokumentasi |
| `refactor/` | Refactor tanpa ubah behavior |
| `style/` | Formatting, styling (CSS/UI) |
| `test/` | Tambah/ubah test |
| `ci/` | CI/CD config |
| `db/` | Database migration, schema change |

### Contoh:
```
feat/order-status-tracking
fix/checkout-form-validation
db/add-contact-messages-table
chore/update-next-16
docs/update-commit-rules
```

---

## 3. Commit Message Convention

### Format:
```
[Type] short description
```

### Allowed Types:
| Type | Kegunaan |
|---|---|
| `[Feat]` | Fitur baru |
| `[Fix]` | Bug fix |
| `[Hotfix]` | Fix urgent |
| `[Docs]` | Dokumentasi |
| `[Style]` | Formatting, CSS, UI styling |
| `[Refactor]` | Refactor code |
| `[Test]` | Tambah/ubah test |
| `[Chore]` | Maintenance, deps |
| `[CI]` | CI/CD pipeline |
| `[DB]` | Database schema/migration |
| `[Perf]` | Performance improvement |
| `[Revert]` | Revert commit sebelumnya |

### Rules:
1. **Subject** max 72 karakter, imperative mood ("add" bukan "added")
2. **Deskripsi jelas** — jelaskan apa yang diubah, bukan "update" atau "fix"
3. **1 commit = 1 perubahan** — jangan campur multiple unrelated changes

### Contoh:
```
[Feat] Order status tracking with admin dashboard
[Fix] Checkout form validation for empty cart
[DB] Add contact_messages and newsletter_subscribers tables
[Chore] Bump next to 16.2.6
[Refactor] Replace localStorage orders with SQLite repository
```

---

## 4. Pull Request (PR) Rules

### PR Title Format:
```
[Type] short description
```
*(Sama dengan commit message)*

### PR Description Template:
```markdown
## Deskripsi
<!-- Jelaskan apa yang diubah dan kenapa -->

## Type of Change
- [ ] [Feat] Fitur baru
- [ ] [Fix] Bug fix
- [ ] [Docs] Dokumentasi
- [ ] [Style] UI/CSS
- [ ] [Refactor] Refactor
- [ ] [DB] Database change
- [ ] [Chore] Maintenance

## Checklist
- [ ] `pnpm typecheck` lulus
- [ ] `pnpm lint` lulus
- [ ] `pnpm format:check` lulus
- [ ] `pnpm build` lulus
- [ ] Tidak ada console error
- [ ] Database migration (jika ada) sudah di-test

## Screenshots (jika UI change)
<!-- Paste screenshot di sini -->

## Related Issues
Closes #[issue_number]
```

### Rules:
1. **1 PR = 1 fitur/fix** — jangan campur multiple unrelated changes
2. **Wajib ada description** — minimal 2 kalimat
3. **Self-review dulu** sebelum merge
4. **Draft PR** jika belum selesai tapi perlu visibility
5. **Rebase** sebelum merge, jangan merge commit

---

## 5. Folder & File Naming

### Folder (kebab-case):
```
app/[locale]/admin/orders/
components/auth/
lib/db/
```

### File:
```
Component: kebab-case → site-header.tsx, product-card.tsx
Page:      page.tsx   → app/[locale]/collection/page.tsx
Layout:    layout.tsx  → app/[locale]/admin/layout.tsx
Loading:   loading.tsx → app/[locale]/collection/loading.tsx
Server Action: kebab-case → auth.ts, orders.ts
Repository:    kebab-case → products.repo.ts, users.repo.ts
Schema:        kebab-case → schema.ts
Utility:       kebab-case → format.ts, utils.ts
Type:          index.ts   → types/index.ts
Config:        kebab-case → next.config.ts, tsconfig.json
```

### Export Convention:
```
1 file = 1 component/function (named export)
Multiple small utils = named exports dari 1 file
Server actions = named export dari file di lib/actions/
```

---

## 6. Git Workflow

### Alur:
```
1. Pull latest main
2. Buat branch baru: feat/nama-fitur
3. Develop & commit (atomic commits)
4. Push ke remote
5. Buat PR ke main
6. Self-review
7. Merge (squash & merge / rebase)
8. Hapus branch
```

### Rules:
1. **Jangan push langsung ke main** (kecuali hotfix solo)
2. **Squash merge** untuk fitur (1 commit per PR)
3. **Rebase merge** untuk fix kecil
4. **Delete branch** setelah merge

---

## 7. Database Rules (SQLite + Drizzle)

### Schema Change:
```
1. Edit lib/db/schema.ts — tambah/ubah tabel
2. Edit lib/db/migrate.ts — tambah CREATE TABLE / ALTER TABLE
3. Edit repository terkait (lib/db/*.repo.ts)
4. Jalankan `pnpm build` untuk verifikasi
```

### Naming:
```
Table:     snake_case → contact_messages, order_items
Column:    snake_case → created_at, shipping_full_name
Repo:      kebab-case → products.repo.ts, messages.repo.ts
Action:    kebab-case → lib/actions/orders.ts
```

### Rules:
1. **Selalu update schema + migrate** — jangan manual SQL
2. **JSON columns** untuk localized strings (materials, care, shipping)
3. **Nullable columns** untuk field opsional
4. **Verify build** setelah schema change

---

## 8. Verification Checklist

Sebelum commit, pastikan:

```bash
pnpm typecheck    # TypeScript: tidak ada type error
pnpm lint         # ESLint: tidak ada lint error
pnpm format:check # Prettier: formatting konsisten
pnpm build        # Next.js: build berhasil
```

Jika ada error, fix dulu sebelum commit. Jangan commit code yang break build.

---

## Jangan commit file ini!

*Last updated: 2026-07-04*
