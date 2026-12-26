# Owner verification test results - Phase 1/1A

### 1. VoiceOver
1. Navigate by heading through North ridge and Sample A. ❌ Mac Chrome and SwiftUI: Page heading not spoken. North ridge sample not read out.
2. Hear the field name and hint, submit blank twice, then “Ridge”. ✅
3. Expect one useful response each time. ❌ iPhone Chrome: focus moves from button to text field, error message is not read aloud.
4. Open Unknown: confirm the title is spoken, background controls are unavailable, Close is reachable and dismissal returns to the opener. ❌ Mac Chrome or SwiftUI: Title not spoken on either.

### 2. Mac keyboard
1. In Chrome check one dialogue cycle (Tab, Shift-Tab, Escape). ❓ Tabbing goes through browser window controls, including bookmarks, before returning to close button in modal. Is this expected?
2. In SwiftUI with Keyboard navigation on, traverse controls both ways. ✅
3. Open Reset from its button, check visible focus stays in the sheet and returns on Escape. ✅

### 3.Physical iPhone
1. On the same pass, rotate, scroll with browser bars changing, enlarge text, tap labels and edit with the onscreen keyboard open. ✅
2. Check content and dismissal remain reachable. ✅
3. Try a hardware keyboard if available. 🚫

### 4. Mac preferences
  1. With System selected, switch appearance with Reset open. ✅
2. Spot-check increased contrast, reduced transparency and reduced motion on both surfaces where supported. ✅
3. Check readability and focus, not exact colours. ✅
