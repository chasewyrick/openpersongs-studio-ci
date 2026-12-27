# OpenPersonGS Studio — iOS TestFlight CI

This public repository only holds an **AES-256-GCM encrypted** build payload (`payload.bin`) and the macOS workflow that builds, signs and uploads the OpenPersonGS iOS app to App Store Connect for TestFlight testing.

- No plaintext source or app assets are stored in this repository.
- `payload.bin` is decrypted only inside the GitHub Actions runner using the `PAYLOAD_KEY` repository secret.
- Apple signing uses the `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID` and `ASC_KEY_P8_BASE64` repository secrets.
- The editable source lives in the private repository `chasewyrick/openpersongs-studio`.
- The Windows desktop app is separate and is not part of this workflow.

Trigger a new TestFlight build from **Actions → Upload OpenPersonGS to TestFlight → Run workflow**.

The workflow runs on a GitHub-hosted macOS runner with Xcode, builds the iOS web bundle, syncs Capacitor, archives the app, and either uploads directly to App Store Connect (`destination=upload`) or exports a signed IPA artifact when `export_ipa_only` is enabled.
