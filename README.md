# Mochi Pet

## Android release APK

The Android project is in `android/`. To build a signed release APK, add these
repository Actions secrets:

- `ANDROID_KEYSTORE_BASE64`: base64-encoded PKCS12/JKS keystore
- `ANDROID_KEY_ALIAS`: signing key alias
- `ANDROID_KEY_PASSWORD`: signing key password
- `ANDROID_STORE_PASSWORD`: keystore password

This checkout has a locally generated signing keystore at
`android/signing/mochi-pet-release.keystore`; it is ignored by Git. Its alias
is `mochi-pet`, and its password is in the ignored local file
`android/signing/password.txt`. The key and password are not committed.

```sh
base64 -w 0 android/signing/mochi-pet-release.keystore
cat android/signing/password.txt
```

Save the first command's output as `ANDROID_KEYSTORE_BASE64`, use `mochi-pet`
for `ANDROID_KEY_ALIAS`, and use the password file's contents for both
`ANDROID_KEY_PASSWORD` and `ANDROID_STORE_PASSWORD`. Do not commit the
keystore or its password.

Run the **Android Release APK** workflow manually or push a version tag such
as `v1.0.0`. It builds and verifies the signed release APK before uploading
`mochi-pet-release-apk`. If signing, release assembly, verification, or signed
artifact upload fails, it builds and uploads `mochi-pet-debug-apk` instead.