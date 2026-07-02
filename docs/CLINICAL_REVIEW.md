# Clinical content review checklist

Use this document before heavy marketing or paid promotion of the Hormone Dynamics Atlas. The app is **educational only**; this review ensures copy aligns with Adair Clinic standards and reduces medico-legal risk.

**Reviewer:** _________________________ **Date:** _____________

**Status:** [ ] Approved for patient-facing use  [ ] Approved with edits  [ ] Not approved

---

## Global disclaimers

- [ ] Footer and bridge copy state the tool is not diagnostic
- [ ] No language implies definitive diagnosis from symptom selection alone
- [ ] Appointment CTA does not promise specific treatment outcomes

**Locations:** `index.html` (edu-foot, bridge modal, appointment block), condition `short` / `full` text in `assets/atlas-data.js`

---

## Lab reference ranges (`assets/atlas-data.js`)

Each condition’s `hormones[].lab` fields contain reference ranges. These need clinician sign-off — ranges vary by lab, assay, age, cycle day, and patient context.

| Condition       | Hormone entries with `lab` field | Reviewed |
|-----------------|----------------------------------|----------|
| Perimenopause   | Estrogen, Progesterone, Testosterone | [ ] |
| Menopause       | Estrogen, Progesterone, Testosterone | [ ] |
| Andropause      | Testosterone, Estrogen, Cortisol | [ ] |
| PCOS            | Testosterone, Insulin, Progesterone | [ ] |
| Thyroid         | T3, T4, Cortisol | [ ] |
| Adrenal         | Cortisol, DHEA, Progesterone | [ ] |
| PMDD            | Progesterone pathway, Estrogen, Cortisol | [ ] |

**Action items:**
- [ ] Confirm ranges match protocols used at Adair Clinic
- [ ] Add “interpret with clinician / cycle context” where missing
- [ ] Remove or soften “optimal” language if not clinic policy

---

## BHRT and treatment claims

Review `bhrt` and `methods` fields per condition:

| Condition       | BHRT copy reviewed | Methods list accurate |
|-----------------|--------------------|-----------------------|
| Perimenopause   | [ ]                | [ ]                   |
| Menopause       | [ ]                | [ ]                   |
| Andropause      | [ ]                | [ ]                   |
| PCOS            | [ ]                | [ ]                   |
| Thyroid         | [ ]                | [ ]                   |
| Adrenal         | [ ]                | [ ]                   |
| PMDD            | [ ]                | [ ]                   |

**Flagged phrases to verify:**
- “Most effective treatments” (menopause BHRT)
- “Many patients say BHRT gave them their life back”
- Timeline claims (“within weeks”, “3–6 months”)
- PMDD: SSRIs, luteal-phase care — ensure aligned with scope of practice

---

## Symptom-to-condition matching logic

The app ranks conditions by **symptom overlap percentage**, not clinical algorithms.

- [ ] Reviewer understands this is illustrative, not a scoring system
- [ ] Conditions with `g: "both"` (thyroid, adrenal) behave correctly for male/female
- [ ] Symptom list (`SYMPTOMS`) reflects complaints seen in clinic

**Code:** overlap scoring in `index.html` → `renderConditions()`

---

## Organ / anatomy copy (`AREA_HINTS`)

- [ ] Anatomical descriptions are accurate for patient education level
- [ ] No overstated organ–symptom causation

---

## Signal meters (`SIGNAL_LEVELS`, `SYMPTOM_SIGNAL_PROFILE`)

Illustrative “network load” meters — not derived from labs or validated models.

- [ ] Copy near meters (if any) clarifies educational / relative scale
- [ ] Reviewer comfortable patients won’t interpret as lab results

---

## Provider block

Appointment section references **Kris, FNP-BC** and Adair Clinic.

- [ ] Credentials current and correct
- [ ] Booking path (`clinicUrl` in `site-config.js`) is correct

---

## Post-review edits log

| Date | Section | Change | By |
|------|---------|--------|-----|
|      |         |        |     |

---

## Sign-off

**Clinician signature:** _________________________ **Date:** _____________

After sign-off, update this file’s status and commit. Consider enabling analytics only after approval.
