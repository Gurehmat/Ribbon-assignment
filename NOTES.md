# NOTES.md

## Component structure

I kept this flat. App.tsx holds all the state and renders whichever step is active. The five components (StepBusinessInfo, StepPayment, StepReview, StepComplete, ProgressIndicator) are purely presentational - they take props and call callbacks, nothing else.

I didn't want to reach for Context or a state library for something this small. It would've added complexity without adding anything useful. One parent, five children, clear data flow.

Shared types (FormData, CurrentStep) are in types.ts so nothing imports from App.tsx directly.

## Form state across steps

Everything lives in one formData object at the top of App.tsx. Along with that:

- `paymentConfirmed` - whether Step 2 has been completed
- `currentStep` - which step is showing
- `rejectionState` - drives the banner and the Resubmit label
- `hasSimulatedRejection` - tracks whether we've already done the first rejection
- `step1ValidationError` / `step1EmailError` - inline errors on Step 1

Keeping it all in one place means navigating between steps never loses anything. No serialization, no syncing, no bugs from state living in two places.

## Rejection flow

This was the interesting part. The key constraint was: payment stays confirmed, everything else stays filled, only the business name needs to change.

First submit on Step 3 sets `hasSimulatedRejection` to true, sets `rejectionState` to true, and sends the user back to Step 1. The banner shows the exact copy from the spec.

When they fix the name and hit Next, the useEffect watching `[currentStep, paymentConfirmed]` sees they're landing on Step 2 with payment already done and skips straight to Step 3. They never re-confirm payment.

Second submit goes to Step 4.

`hasSimulatedRejection` is the only reason I needed a second boolean beyond `rejectionState`. Without it I couldn't tell whether a Step 3 submit should reject or complete.

## What's shown vs validated vs tracked internally

Shown on the Review step: all four fields. I chose to show everything, not just the business name, because the user is about to submit a legal registration and should verify the full picture.

Validated before leaving Step 1: all fields non-empty (trimmed), and email matches a basic regex that checks for @ and a domain. Email format also gets its own error message separate from the general "fill in all fields" one.

Tracked but not shown: `paymentConfirmed`, `hasSimulatedRejection`, `rejectionState` as raw values. The user sees the effects of these (skipped step, banner, button label) but not the underlying state.

## What I'd improve with more time

Field-level errors on Step 1 instead of one generic message - highlight the specific field that's empty.

Email validation on blur rather than on Next click so the user gets feedback earlier.

Focus management on step transitions - on rejection return, focus should land on the banner so screen readers catch it.

In a real version the rejection would come from an API response, not a hardcoded first-submit flag. The structure here would map cleanly to that - swap the flag check for an async call and handle the response the same way.