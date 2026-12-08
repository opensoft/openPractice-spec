## 1. First QA slice

- [x] 1.1 Add the signup requirements and validate the draft with strict OpenSpec.
- [x] 1.2 Add Start now, email verification and a restricted queue for verified requests.
- [x] 1.3 Issue the existing Frappe invitation from that queue and route first sign-in to New Practice.
- [x] 1.4 Test verification, invitation, sign-in and authorization with a synthetic mailbox. Cover duplicate requests, expiry and reissue, replay, an existing User, and operator-only approval.
- [x] 1.5 Validate on the dedicated QA host with its outgoing mail path, using a controlled mailbox, and record proof that the invited administrator lands on New Practice.
- [x] 1.6 Verify the shared Next step for new and returning administrators and test native sign-in with the prefilled email.

### Acceptance evidence

On 2026-11-28, the disposable Frappe QA site used a synthetic mailbox and real SMTP to an isolated mail capture service. The browser completed verification, the operator sent a native Frappe invitation, and the invitee set a password, arrived signed in at New Practice, and saved a synthetic office. The run also checked duplicate requests, existing-account behavior, expiry and reissue, replay, operator-only approval, access denials, and the disabled feature flag.

- [GitHub Actions signup acceptance for code revision 0158295](https://github.com/opensoft/openPractice-code/actions/runs/46140893501)

The tested revision is staged in QA ACR as `apps/open-practice:signup-0158295` at digest `sha256:4749b39228ac51df45026b62fe01accd4ab34af2e1d77617b507d998a4a792fd`.

On 2026-11-28, Spaceship DNS and verified HTTPS served `openpractice.opensoft.dev`. The QA edge and workloads applied tenant revision `ad46b15bf324e5d279ecbb161a5bd8cc4b43a09f` from [PR #484](https://github.com/opensoft/Opensoft-Tenant/pull/484). The five PracticeLab deployments ran the staged digest. The site backup and migration completed, including the Signup Request DocType.

The hosted Edge run `05113f0314` verified receipt of both Frappe-generated messages in the dedicated Microsoft 365 QA inbox using a mailbox-scoped Graph handoff for this test. The invitee completed native password setup, landed signed in at `/new-practice`, and saved a synthetic office.

In the assisted run, Exchange rejected Frappe's mailbox-scoped SMTP connection with `535 5.7.3`. Public signup was disabled after that run.

Later on 2026-11-28, the mailbox-scoped Exchange OAuth SMTP retry succeeded. The site-level Frappe scheduler was disabled, so it was enabled on PracticeLab. In hosted run `5add85e14e`, the scheduled Frappe email worker sent both the verification and welcome invite emails as `openpractice-qa@opensoft.one`. Both were read back from the dedicated QA inbox, at 13:36:33 and 13:44:34 La Paz time respectively. Both queue entries showed Sent. The invitee set their password, landed signed in on `/new-practice`, and saved a synthetic office. Public signup remained enabled and `/start` returned HTTP 200. Temporary inbox-reader permissions and the test reader identity were removed.

The disposable browser test for revision `71ef8a5` used the same work-email and Next step for returning and new users. It verified that both see the same instructions, that the native login form receives the entered address in the same tab, and that a returning administrator signs in and opens New Practice. The test also repeated the new-user verification and invitation path. [Shared entry browser test](https://github.com/opensoft/openPractice-code/actions/runs/46182910456)

## 2. Keycloak QA slice

- [x] 2.1 Implement Keycloak sign-in through the shared work email and Next entry.
- [x] 2.2 Test the existing administrator's explicit link and unchanged setup on a disposable site.
- [x] 2.3 Test the approval requirement and matching invitation before new setup access on a disposable site.
- [x] 2.4 Register the client in the shared QA realm, configure the hosted site, and repeat the three access cases with synthetic users.
- [x] 2.5 Confirm receipt of the hosted Keycloak invitation in the dedicated QA inbox.

### Disposable acceptance

On 2026-11-29, the Keycloak browser step passed against an isolated Frappe site and Keycloak 26.4.7 at code revision `a9c8fd0`. The existing administrator retained their saved setup. A signed-in identity without access could submit a request and was denied the protected APIs. The operator issued an invitation through the test mail queue. A different Keycloak identity was denied and the intended invitee opened New Practice. With public requests paused, the linked administrator still signed in through Keycloak and the legacy password route rejected the linked user. The exact image was staged in QA ACR. [Keycloak browser test](https://github.com/opensoft/openPractice-code/actions/runs/46317646127)

### Hosted acceptance

On 2026-11-30 (La Paz), [openPractice QA](https://openpractice.opensoft.dev/start) used the confidential client `openpractice-qa` in the shared QA `opensoft` realm with its credential from `kv-openpractice-qa`. The five PracticeLab deployments ran code revision `2370d01cd9884dcf37cea3451ef423b6cb301f87` at image digest `sha256:c2aa23d02ff8301447546a0873a8c73f7ff7cc6851c39aa467645668c5fca190`. All three hosted browser checks passed with synthetic users that had no Keycloak administration roles. [QA deployment PR](https://github.com/opensoft/Opensoft-Tenant/pull/497) and [disposable browser CI for the deployed revision](https://github.com/opensoft/openPractice-code/actions/runs/46536774726)

- **Existing practice administrator.** The explicit Keycloak issuer and subject link resolved to the existing Frappe account. Signing in through Work email and Next opened New Practice with the saved office and legal entity unchanged.
- **Invited practice administrator.** The operator approved the verified request. The matching Keycloak user accepted the Frappe invitation and opened New Practice with a blank setup. Frappe consumed the invite and linked the new account to the Keycloak identity.
- **Unapproved identity.** The user could submit an access request, which stayed pending. Practice setup and the invite review queue denied access. Frappe created neither a local account nor an identity link for that user.

The 2026-11-30 hosted browser check used the link from the exact Frappe mail queue entry. Frappe marked that invitation Sent. The SMTP sender identity returned HTTP 403 on the Graph inbox read.

On 2026-12-01, a dedicated Exchange application with `Application Mail.ReadBasic` scoped to `openpractice-qa@opensoft.one` received HTTP 200 for the QA inbox and HTTP 403 for a control mailbox. Frappe sent a fresh synthetic Keycloak invite through its scheduled mail queue. The invite arrived in the dedicated QA inbox at 05:04:19 La Paz time. The inbox message and the Frappe queue entry marked Sent had the same Internet Message-ID (SHA-256 `d667729b82cd06965b3081950ca78a7c6ee2c549004a0ca0c461dd396c64ce77`).

#### Hosted regression at `103d500`

On 2026-12-01, the five PracticeLab deployments at openpractice.opensoft.dev ran code revision `103d500663285d381146be6cb36d098ab5ca5a75` at image digest `sha256:f991d870a9c34a67f34900202f06ad32f02101cacc51ab0679ec8d0c2a8498fa`. Flux applied tenant revision `c55b4c219c9522df7a50445f1c9ea84a1a8c893a`, and the site migration completed before the synthetic browser checks. [Code revision](https://github.com/opensoft/openPractice-code/commit/103d500663285d381146be6cb36d098ab5ca5a75) · [QA deployment PR](https://github.com/opensoft/Opensoft-Tenant/pull/518)

- **Existing administrator.** Work email and Next led through Keycloak to New Practice with the saved office and legal entity intact.
- **Request access.** An unlinked Keycloak identity signed in through the shared entry without presenting an invitation. The user could request access, and the setup API and signup queue denied access. Frappe had no local user or identity link for that account at this step.
- **Administrator invitation.** The same identity then accepted its previously delivered, unredeemed administrator invitation and opened a blank New Practice. Frappe linked the new administrator to its Keycloak identity and consumed the invitation.
- **Provider invitation resumption.** The new administrator saved a synthetic practice and sent a fresh provider invitation to the existing linked administrator. In a signed-out browser session, the recipient opened the invitation, signed in through Keycloak, and returned to the same invitation. Accepting it opened My Practices for the invited practice and showed the Provider role. Frappe persisted the provider membership and consumed the invitation.

The scoped QA inbox reader matched the provider invitation's Internet Message-ID to the Frappe queue entry marked Sent. The message arrived in `openpractice-qa@opensoft.one` at 09:56:08 La Paz time on 2026-12-01.

#### Hosted home and sign-out regression at `47184f9`

On 2026-12-02 (La Paz), Flux applied tenant revision `5b795bddbf4122cc4f8d4ac781682ed6510bfdb0`. All five PracticeLab deployments were ready at image digest `sha256:e2b4297ca968b6a7af28f62c7cd34df97172ccf3cc8840fcb15e8bf6bea3271d`, built from the pinned code revision `47184f9f0a86c10808e27e744ff2d6087217c22a`. The hosted Edge browser checks passed at [openPractice QA](https://openpractice.opensoft.dev/). [Code revision](https://github.com/opensoft/openPractice-code/commit/47184f9f0a86c10808e27e744ff2d6087217c22a) · [QA deployment PR](https://github.com/opensoft/Opensoft-Tenant/pull/530)

- **Signed-out home.** A fresh browser session opened `/` and saw the openPractice home. **Start now** opened `/start` with the **Work email** field.
- **Signed-in home.** A synthetic administrator signed in through Keycloak and retained their saved practice setup. Navigating directly to `/` showed the home with **My Practices** and **Practice setup**.
- **Sign out from the user icon.** The user icon opened a menu with **Sign out** on Home and New Practice. Choosing **Sign out** from Home completed Keycloak sign-out and returned to the signed-out home. The practice setup API denied access after sign-out.

##### Post-merge hosted smoke

On 2026-12-02 at 12:12 La Paz time, after the assembly merged at `812d12f`, all five PracticeLab deployments were ready at the same image digest listed above for `47184f9`. The running container image IDs matched the Azure Container Registry build, and Flux reported the QA workloads ready at tenant revision `ade9a6449e30422d195d9d376afb10a0053b7df9`. All three Edge browser smoke checks passed at [openPractice QA](https://openpractice.opensoft.dev/). [Assembly PR #16](https://github.com/opensoft/openPractice/pull/16) · [QA image manifest at the reconciled revision](https://github.com/opensoft/Opensoft-Tenant/blob/ade9a6449e30422d195d9d376afb10a0053b7df9/gitops/azure/practicelab/overlays/qa/onboarding-image.yaml)

- **Signed-out home.** Opening `/` in a fresh browser session showed Home. **Start now** opened `/start` with the **Work email** field.
- **Signed-in home.** A synthetic Keycloak administrator retained their saved setup. Opening `/` directly showed Home with **My Practices** and **Practice setup**.
- **Sign out from the user icon.** The user icon showed **Sign out** on Home and New Practice. Selecting it from Home completed Keycloak sign-out and returned to the signed-out home. The practice setup API denied access afterward.

## 3. Domain-first signup in synthetic QA

- [x] 3.1 Specify the domain lookup, existing-practice sign-in and invite-free email verification.
- [x] 3.2 Implement domain routing and restricted email-link signup using the QA mail queue.
- [x] 3.3 Run browser acceptance for a new prospect, existing sign-in and verification link replay.
- [x] 3.4 Deploy to the QA site and verify inbox delivery and the New Practice handoff.

### Disposable acceptance

On 2026-12-02, an isolated Frappe site ran the immutable image built from code `8c52a76`. A new synthetic address on an unassociated domain received the verification message through Mailpit. Opening the link in a fresh browser and confirming the email started a setup-only session at a blank **New Practice**. The request had no operator invitation. Before confirmation, the setup API denied access. After confirmation, the setup API allowed access, and the signup review queue still denied access. Replaying the first link was rejected.

Saving the practice registered its synthetic domain. A different address on that domain was sent to the configured Keycloak authorization endpoint. The verified setup account received a fresh link and returned to its saved practice. [Candidate code](https://github.com/opensoft/openPractice-code/commit/8c52a76cb2df915d3c6b6602e88476334f15cea0)

#### Verification link issued before domain association

On December 7, 2026, the isolated Frappe, Mailpit and Keycloak run on test revision `713d4859b8240f3ee08bf1e6892c69f2bd781602` issued a verification email while a synthetic practice domain was unassociated. After the first prospect created the practice, confirming the earlier unused link left its recipient signed out. Entering the same work email initiated Keycloak without sending another verification email. The verified Keycloak identity could request access, and the protected setup endpoint denied the request. An administrator confirmed that the recipient had neither a local account nor a practice access record. The original administrator could still reopen their saved practice. [Exact disposable acceptance](https://github.com/opensoft/openPractice-code/actions/runs/47940689986/job/147053119713) · [Test change](https://github.com/opensoft/openPractice-code/pull/56)

The GitHub browser suite also passed its Keycloak signup step with the same runtime source. It exercised existing sign-in with the saved practice, the original invitation route, and the new email-link flow. [Browser CI](https://github.com/opensoft/openPractice-code/actions/runs/46998324150)

#### Concurrent first practice saves

On December 7, 2026, the disposable PracticeLab run for code `e3c80aef3e2c1b8ae87eb39d3323a702b87629be` covered the AS-06 domain uniqueness rule. Two prospects at the same synthetic domain each confirmed a separate email link before either saved a practice. Concurrent first-save requests returned HTTP 200 and 417. An administrator read back exactly one practice associated with the domain and confirmed that the other prospect had no practice access record. The other prospect still had an empty setup and received HTTP 403 when opening the winning practice. The successful prospect repeated the save and kept the same practice ID. [Disposable browser run](https://github.com/opensoft/openPractice-code/actions/runs/47957340863/job/147110555250) · [Test change](https://github.com/opensoft/openPractice-code/pull/61)

### Hosted domain-first acceptance

On 2026-12-02 at 20:40 La Paz time, all five PracticeLab deployments ran the image built from code `8c52a76cb2df915d3c6b6602e88476334f15cea0` at digest `sha256:a0ec1bece3de224f9d41c246dda6e28656b6b04ffcd32dc1c2ee671e195f88a5`. The QA migration completed and the domain-first flag was enabled. [QA rollout](https://github.com/opensoft/Opensoft-Tenant/pull/541)

- **Existing practice.** Work email and **Next** led the linked administrator through Keycloak to their saved setup.
- **New prospect.** **Next** stayed on openPractice. The verification message arrived in the dedicated QA inbox at 20:40:06 La Paz time. Its Internet Message-ID matched the Frappe queue entry marked Sent, with SHA-256 `7b122ea8e75d7df4443e0a920d6a36be2b6ba11cc28379299f8350ad0a682270`.
- **First sign-in.** Confirming the email in a fresh browser opened a blank **New Practice**. The request recorded no operator invite. The account held the setup role, and the signup review and claim APIs denied access. The used link could not open another session.

## 4. Practice Home and first setup in QA

- [x] 4.1 Build Home, the Start setup state, and the three-step first practice flow.
- [x] 4.2 Run browser regression tests for returning sign-in and invite-free practice creation.
- [x] 4.3 Deploy the exact candidate to QA and verify both Home states, Keycloak sign-in, and email receipt through practice creation.
- [x] 4.4 Verify the dashboard layout, authorized practice switching, and the first-setup regression on hosted QA.

### Browser CI

The browser suite covered signed-out entry, an existing Keycloak administrator on Home, a provider seeing their joined practice, and an email-verified prospect going from Start setup through Review & create. It confirmed that review alone did not save a record, edits were preserved through creation, Home showed the saved practice, and a used verification link could not start a new session. The full scheduling regression job also passed. [Browser and regression run](https://github.com/opensoft/openPractice-code/actions/runs/47175427918)

### Hosted QA acceptance

On 2026-12-03 La Paz time, Flux applied tenant revision `e8e97a6a1c19cc096b5474ac789337289df8f6ed`. All five live PracticeLab application pods ran their app and init containers at `sha256:4911928ee30e32279b5dc2388927542e38a2a4798cca66663c7910530621db5b`, built from code `8ef1fc86c303c2e576c79f69df408b4f476bb493`. [QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/557) · [Hosted QA](https://openpractice.opensoft.dev/)

- **Home.** A signed-out browser saw Start now. The verified prospect with no practice saw Start setup. After creation and a browser reload the same user saw their saved practice under My Practice.
- **Existing access.** The saved administrator signed in through the QA Keycloak realm and landed on My Practice. The same saved setup opened from the dashboard, and the account menu still exposed Sign out.
- **Self-serve signup.** The QA mailbox received the verification message at 15:12:26 La Paz time. Its Internet Message-ID matched the Frappe queue entry marked Sent (SHA-256 `d091da61619462429809efb1d36cb451789827da50a16d1121e596992542864b`). Confirmation in a fresh browser opened Practice details with Verify email complete. Review let the prospect edit the address before saving. Create practice saved one record and returned to Home. A server readback confirmed the setup-only role and the absence of an operator invite. A replay of the link was denied. The test released its temporary association on the shared QA mailbox domain after readback.


### Hosted dashboard layout follow-up

On 2026-12-03 La Paz time, the QA site served code `6fcd35f9e4f3b51dacb04ca55c81915e852fe140` at image `sha256:dd9cdb1563c2ad89cc87c512589b057d1b4d252cb1256dfe96f5bd7c681b2d88` from tenant commit `87556ef211835db3343982d4d0980a05803b8648`. [QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/563) · [Browser and regression checks](https://github.com/opensoft/openPractice-code/actions/runs/47202104145)

- **Dashboard.** Hosted Home showed the workspace sidebar, active-practice header, session panels, and practice overview. The existing administrator switched to an authorized provider practice and returned to the owned practice. A direct request for an unauthorized practice returned 403. Practice-level session values showed the unavailable state.
- **Signup.** A fresh verification email reached the controlled inbox at 17:44:57 La Paz time. The verified prospect opened Start setup, edited a detail on Review & create, and saved a single synthetic practice without an operator invitation. The dashboard persisted after reload. Verification replay was denied.

The web, worker, and scheduler deployments were ready on the expected image. The QA websocket was pending because the eligible node had insufficient unreserved memory. The hosted dashboard and signup passed using the web and mail services.

### Hosted QA acceptance at assembly-pinned `ecb7a4c`

On 2026-12-03 La Paz time, PracticeLab QA served the assembly-pinned code `ecb7a4c7f8b28654f5e83442f9a4106ceb0652b1` from Tenant revision `4a5109fa43aaf1b0593a24e9077328265e7ecb0c`. The QA backup and migration passed, and readback confirmed the Visit type column. All five live application pods matched the pinned digest for all ten application and init containers at `sha256:93fe240a15f8bd53fc50fbc8639cabc233953493e194c103fe6a470a32d9af3e`. [Assembly pin](https://github.com/opensoft/openPractice/pull/20) · [QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/566) · [Exact-source CI](https://github.com/opensoft/openPractice-code/actions/runs/47212207045)

- **Dashboard.** Signed-out Home showed **Start now**. The signed-in dashboard showed **My Practice**, workspace navigation, the active practice, the session panels, and the practice overview. The verified prospect saw **Start setup** before creating a practice and saw the saved practice after reloading Home.
- **Practice switching.** The existing administrator switched from the owned practice to an authorized provider practice and back. A direct request for an unauthorized practice returned 403.
- **Keycloak sign-in.** The linked administrator signed in through QA Keycloak, landed on **My Practice**, and opened the saved setup from the dashboard.
- **Step 1 — Verify email.** The fresh synthetic prospect received the verification email in the controlled QA inbox at 18:40:12 La Paz time and confirmed it in a fresh browser. The Internet Message-ID matched the Frappe queue entry marked Sent (SHA-256 `c080c3ef355bffb2b2a2ef7cee90b94b4cf77abc8147935e996561e55025fc60`). The used link was rejected on replay.
- **Step 2 — Practice details.** The verified prospect opened a blank **New Practice** form, entered a synthetic office and legal entity, and advanced to review.
- **Step 3 — Review & create.** The prospect edited the address during review. Readback confirmed that the practice was still unsaved before **Create practice**. Creation saved one practice, and the new dashboard persisted after reload. The signup record confirmed a setup-only account with no operator invitation. The test released the shared QA mailbox domain association after verification.

### Hosted QA acceptance at assembly-pinned `0f3ef54`

On 2026-12-03 La Paz time, PracticeLab QA served code `0f3ef5449cc383ccad3fd31388d51a44f5d6d695` after Flux applied Tenant commit `7a4bd22d40a798b6700e6a54cc21a916bf1a4150`. The QA backup passed. All five live application pods ran their ten application and init containers at `sha256:29ff6a80fb686133be97f492512bb7a1809ea87fb890676a8ff45e5f736043f2`. The deployed Gusto client matched the pinned source, and the existing Visit type column was present. [Assembly pin](https://github.com/opensoft/openPractice/pull/24) · [QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/571) · [Exact-source CI](https://github.com/opensoft/openPractice-code/actions/runs/47245695519)

- **Dashboard.** Signed-out Home showed **Start now**. The existing admin saw **My Practice**, workspace navigation, the active practice, and the practice overview. The verified prospect saw **Start setup** and later saw the saved practice on Home after reload.
- **Practice switching.** The existing admin switched from the owned practice to an authorized provider practice and back. A direct request for an unauthorized practice returned HTTP 403.
- **Keycloak sign-in.** The linked admin signed in through QA Keycloak, landed on **My Practice**, and opened the saved setup from the dashboard.
- **Step 1 — Verify email.** The fresh synthetic prospect received the verification email in the controlled QA inbox at 22:32:30 La Paz time and confirmed it in a fresh browser. The Internet Message-ID matched the Frappe queue entry marked Sent (SHA-256 `8ba07789e3aad626cbeccd7287693438a3e1d1a6159a16785813a986a30aff24`). A replay of the used link was denied.
- **Step 2 — Practice details.** The verified prospect opened a blank **New Practice** form, entered synthetic practice details, and advanced to review.
- **Step 3 — Review & create.** The prospect edited the address during review. Readback confirmed that review had saved no practice. **Create practice** saved one practice with the edited address, and the dashboard persisted after reload. The signup record confirmed a setup-only account and no operator invitation. The test released its temporary association on the shared QA mailbox domain.

### Hosted QA acceptance at assembly-pinned `1cfa7fb`

On 2026-12-04 La Paz time, PracticeLab QA served code `1cfa7fb1e358a55145763bbcd94ce51f8141d9ae` after Flux applied Tenant commit `747fd3f7415d6297a2c491cd46428acb87b52f09`. All five application pods matched the corrected image across ten application and init container image IDs at `sha256:85aa3911a78b9d84b64efb57ad3679f53c7f67b8dc3329208281358fd768f0ef`. [Assembly code pin](https://github.com/opensoft/openPractice/pull/27) · [Corrected QA deployment](https://github.com/opensoft/Opensoft-Tenant/pull/577)

- **Dashboard.** Signed-out Home showed **Start now**. The linked admin saw **My Practice**, and the verified prospect saw **Start setup** before creating a practice.
- **Practice switching.** The admin switched to an authorized provider practice and back to the owned practice. A direct request for an unauthorized practice returned HTTP 403.
- **Keycloak sign-in.** The linked admin signed in through QA Keycloak, landed on **My Practice**, and opened the saved setup.
- **Step 1 — Verify email.** A fresh synthetic prospect received the verification email in the controlled QA inbox at 00:24:06 La Paz time and opened setup in a fresh browser. The Internet Message-ID matched the Frappe queue entry marked Sent (SHA-256 `67555d89ee5311f6a041b740d8a8b0837c8226ab0f64b8ff3c76692e544d70de`). A replay of the used link was denied.
- **Step 2 — Practice details.** The prospect entered synthetic details in the blank **New Practice** form and advanced to review.
- **Step 3 — Review & create.** The prospect edited the address during review. The review saved no record. **Create practice** saved one practice with the edited address, and Home showed it after reload. Readback confirmed a setup-only account and no operator invite. The test released the temporary association on the shared QA mailbox domain.

An earlier signup attempt on the corrected image stopped at a review-stage assertion. A fresh run passed the same checks on that image.

## 5. Future scope

- [ ] 5.1 Resolve and specify workspace provisioning, practice membership, MSO tenancy, and cross-practice authorization.
- [ ] 5.2 Resolve and specify identity provider, MFA and recovery, staff invitation, lifecycle, and subscription ownership.
- [ ] 5.3 Resolve and specify assisted claiming, transfer, revocation, audit, and practice-scoped activation gates alongside `add-practice-onboarding`.
- [ ] 5.4 Record owner ratification for the exact agreed revision before creating a governed Speckit feature.
